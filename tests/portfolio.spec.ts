import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { readContent } from '../content/read.ts';

// Expectations come from the content catalog so editing content never breaks the tests.
const projects = readContent().projects;
const order = projects.map((project) => project.slug);
const [first, second] = projects;
const projectSection = (page: Page, slug: string) => page.locator(`[data-project-slug="${slug}"]`);
const expandedSection = (page: Page, slug: string) =>
  page.locator(`[data-project-slug="${slug}"][data-expanded="true"]`);
const hydrationTimeout = 15_000;

test('homepage preserves the project order and navigation survives back/forward', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'TL;DR' })).toBeVisible();
  await expect(page.locator('[data-project-slug]')).toHaveCount(8);
  expect(await page.locator('[data-project-slug]').evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('data-project-slug')))).toEqual(order);

  const viewButton = page.getByRole('button', { name: `View ${first.title}`, exact: true });
  await viewButton.click();
  await expect(page).toHaveURL(new RegExp(`/projects/${first.slug}/$`));
  await expect(expandedSection(page, first.slug)).toBeVisible();
  await expect(page).toHaveTitle(`${first.title} – Diego Esteves`);
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'TL;DR' })).toBeVisible();
  await expect(viewButton).toBeVisible();
  await page.goForward();
  await expect(expandedSection(page, first.slug)).toBeVisible();
  await page.getByRole('button', { name: 'Return to portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'TL;DR' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('direct project navigation renders content, loads images and appends the next project on scroll', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const firstUrl = new RegExp(`/projects/${first.slug}/$`);
  const secondUrl = new RegExp(`/projects/${second.slug}/$`);
  await page.goto(`projects/${first.slug}/`);
  await expect(expandedSection(page, first.slug)).toBeVisible({ timeout: hydrationTimeout });
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://diegoesteves.ink/projects/${first.slug}/`);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const next = projectSection(page, second.slug);
  await expect(next).toBeAttached();
  await next.evaluate((node) => window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY + 10));
  await expect(page).toHaveURL(secondUrl);
  await expect(page).toHaveTitle(`${second.title} – Diego Esteves`);
  await expect(projectSection(page, first.slug)).toBeAttached();
  await page.goBack();
  await expect(page).toHaveURL(firstUrl);
  await expect(expandedSection(page, first.slug)).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(secondUrl);
  await page.reload();
  await expect(expandedSection(page, second.slug)).toBeVisible({ timeout: hydrationTimeout });
  if (second.blocks.some((block) => block.type === 'image')) {
    const image = expandedSection(page, second.slug).locator('img').first();
    await expect(image).toBeAttached({ timeout: hydrationTimeout });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth),
      { timeout: hydrationTimeout }).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('About navigation and logo return preserve the biography', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'more details >' }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await expect(page.getByRole('heading', { name: 'About me' })).toBeVisible();
  await expect(page.getByText("Hi, I'm Diego Esteves.", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'About me' })).toBeVisible();
  await page.getByRole('button', { name: 'Return to portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'TL;DR' })).toBeVisible();
});

test('all public routes contain text without executing JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const slug of order) {
    const response = await page.goto(`${baseURL}projects/${slug}/`);
    expect(response?.status()).toBe(200);
    expect(await page.locator(`[data-project-slug="${slug}"] p`).count()).toBeGreaterThan(1);
    await expect(page.locator('title')).toHaveCount(1);
  }
  await context.close();
});

test('unknown paths remain 404s instead of receiving an SPA rewrite', async ({ page }) => {
  const response = await page.goto('does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Return to portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'TL;DR' })).toBeVisible();
});
