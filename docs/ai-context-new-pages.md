# Context for creating new portfolio pages

Use this file as source context for an AI assistant (for example Gemini with
NotebookLM) that drafts new project pages for Diego Esteves' portfolio.
The assistant should output **a single JSON file per project** that follows the
format below.

## Technology (minimal overview)

- React 19 + Vite + React Router (Framework Mode), written in TypeScript.
- Pre-rendered to static files (`ssr: false`) and hosted on GitHub Pages.
  There is no runtime server.
- All editable content lives in `content/` as JSON and is validated by Zod
  (`content/schema.ts`) before every build.
- The homepage list and the project routes (`/projects/<slug>`) are generated
  automatically from the JSON files. Adding a project requires **no code changes**:
  only one JSON file plus its images.
- Content is edited locally (Decap CMS) or directly as JSON, then committed on a
  `feature/<name>` branch and opened as a PR to `master`.

## Where things go

| What | Path |
| --- | --- |
| Project data | `content/projects/<slug>.json` (filename must equal `slug`) |
| Project images | `public/images/projects/<slug>/...` (new uploads may also go to `public/images/uploads/`) |
| About page | `content/pages/about.json` |
| Homepage | `content/settings/home.json` |

## Project JSON structure

| Field | Type | Rules |
| --- | --- | --- |
| `slug` | string | Lowercase letters, digits, single hyphens (`my-project`). Never rename later. |
| `title` | string | Display name of the project. |
| `category` | string | Free text, e.g. `design`, `web development`, `web development and design`, `design and illustration`. |
| `coverImage` | string | Image path starting with `/images/...` (no domain, no `..`). Shown in the homepage list. |
| `order` | integer ≥ 0 | Lower numbers appear first; ties sorted by slug. Existing projects use 1–8. |
| `published` | boolean | `false` keeps it out of the public site. |
| `description` | string | Short SEO description. |
| `blocks` | array (≥ 1) | Page body, see below. |
| `links` | array | Optional external links: `{ "url": "https://...", "icon": "github" }`. |

`icon` is optional and one of: `android`, `apple`, `behance`, `facebook`,
`github`, `link`, `linkedin`, `tumbl`. URLs must be absolute `https:`, `http:`
or `mailto:`.

### Body blocks

Blocks render in order. Only three types exist (no extra fields allowed):

```json
{ "type": "text", "body": "Markdown paragraph(s). Use \n\n between paragraphs." }
{ "type": "heading", "text": "Section title", "level": 2 }
{ "type": "image", "src": "/images/projects/my-project/screen.jpg", "alt": "Describe the image", "width": 1000, "height": 653 }
```

- `heading.level` can be 2, 3 or 4.
- `image.width` / `image.height` are the **original pixel dimensions** of the file.
  `alt` may be `""` for decorative images.
- `text.body` supports Markdown (emphasis, links). **No raw HTML, no JSX and no
  inline Markdown images** (`![](...)`); use an `image` block instead.

## Real example (`content/projects/cbf.json`)

```json
{
  "slug": "cbf",
  "title": "CBF app",
  "category": "design",
  "coverImage": "/images/projects/cbf/cover.jpg",
  "order": 8,
  "published": true,
  "description": "Diego Esteves portfolio",
  "blocks": [
    {
      "type": "text",
      "body": "I was responsable to redesign the app of the Brazilian Soccer Team sponsered by Vivo. The app has oficial informations about the team, like news, photos, and a game calendar.\n\nThis job was managed by pactodigital, that invited me to make a whole new art direction for the app. It was launched for iOS and Android, both avaliable for tablets and smartphones.\n\n( ~ circa 2015/07 )"
    },
    {
      "type": "image",
      "src": "/images/projects/cbf/selecao-app.jpeg",
      "alt": "",
      "width": 1000,
      "height": 653
    }
  ],
  "links": []
}
```

Image files for this example: `public/images/projects/cbf/cover.jpg` and
`public/images/projects/cbf/selecao-app.jpeg`.

## Instructions for the AI assistant

1. Write all content in English, in Diego's first-person voice.
2. Output valid JSON only (double quotes, no comments, no trailing commas),
   exactly the fields above and nothing else.
3. Propose a slug, a category, the cover image filename, and a block list
   (text, headings, images) in the order the page should read.
4. Image paths must live under `/images/projects/<slug>/`. List every image file
   Diego needs to provide, and ask for its pixel width and height.
5. Set `"published": false` for drafts and choose an `order` not yet used
   (next free number after the existing ones).
6. Never invent facts, clients, dates or links; ask Diego when unsure.
