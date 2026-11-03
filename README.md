# arcade_project_2_cs6510

CS6510 Project 2 — SvelteKit arcade UI (2048, puzzle, about, contact).

## Setup

```sh
npm install
```

## Develop

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The 2048 game is at `/2048`.

```sh
npm run dev -- --open
```

## Build & preview

```sh
npm run build
npm run preview
```

## Deployed site (GitHub Pages)

**Play the site here (static web page hosted by GitHub Pages, not the repo file browser):**  
https://pages.github.khoury.northeastern.edu/irensuzy/arcade_project_2_cs6510/

The **`docs/`** folder holds the **built** HTML, CSS, and JavaScript for that link. GitHub Pages serves those files; it does not run `npm run build` for you. Edit the app in **`src/`** as usual; when you update the live site, run `npm run build:pages` and commit the updated **`docs/`** on the **`deploy`** branch.

## Dependencies

2048 game logic comes from the published package [`@irensuzy/arcade-core`](https://www.npmjs.com/package/@irensuzy/arcade-core).
