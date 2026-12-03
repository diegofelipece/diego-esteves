# My Portfolio

This repository hosts the source code for [@diegofelipece](https://github.com/diegofelipece)’s portfolio website [diegoesteves.ink](https://diegoesteves.ink).

As a developer, I find it useful to keep this as a public repository, so anyone interested can take a look at my code.

Over the years, I’ve had several different portfolio websites, and at some point, I even considered not having one anymore. As I transitioned from design to development, it became harder to visually showcase my work, and I noticed that many developers don’t even maintain personal portfolios. Still, I realized it’s part of who I am, and a simple way to express a bit of my identity and skills.

For this version, I decided to focus on two main goals: keeping hosting costs low and maintaining a simple structure for updates and maintenance. In the end, I settled on a simple React static website. Since I’m the only one updating the site and updates aren’t very frequent, it doesn't need a database, all the data is simply versioned in the repository. The project originally started as a static Next.js site with no CMS at all, hosted on a DigitalOcean server.

Recently, I migrated everything to Vite for the sake of simplicity and moved the hosting over to GitHub Pages for free, with all the CI running on GitHub as well. I also implemented Decap CMS, which turned out to be exactly what I wanted to build myself: a headless CMS with no server-side requirements, giving me the comfort of a WYSIWYG editor while keeping all my content stored in the codebase as JSON. I’m very happy with that choice.

Hope you like it!
