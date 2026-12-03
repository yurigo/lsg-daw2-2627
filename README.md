# JavaScript examples for DAW 2

This repository contains small, independent examples used to study JavaScript in
the browser and in Node.js. The examples are deliberately small: several are
teaching exercises rather than production-ready applications. Read the guide in
each folder before running or modifying its code.

## Project map

| Project | Main topic | Guide |
| --- | --- | --- |
| `frontend (0612)/hello-arrays` | Arrays, objects, callbacks, and destructuring | [Arrays guide](frontend%20%280612%29/hello-arrays/README.md) |
| `frontend (0612)/hello-dom` | DOM selection, forms, events, and element creation with Vite | — |
| `frontend (0612)/hello-clases` | Classes and a p5.js animation | [Classes guide](frontend%20%280612%29/hello-clases/README.md) |
| `frontend (0612)/hello-functions` | Functions, parameters, scope, and closures | [Functions guide](frontend%20%280612%29/hello-functions/README.md) |
| `frontend (0612)/hello-vite` | Vite modules and p5.js instance mode | [Vite guide](frontend%20%280612%29/hello-vite/README.md) |
| `frontend (0612)/hello-astro` | Astro pages, layouts, and components | [Astro guide](frontend%20%280612%29/hello-astro/README.md) |
| `frontend (0612)/static-pokedex` | Static Pokémon pages generated with Astro and PokéAPI | [Pokédex guide](frontend%20%280612%29/static-pokedex/README.md) |
| `backend (0613)/hello-world-node` | Running JavaScript with Node.js | [Node guide](backend%20%280613%29/hello-world-node/README.md) |
| `backend (0613)/hello-api-full-middleware` | Express routers, middleware, and HTTP endpoints (JavaScript) | [API guide](backend%20%280613%29/hello-api-full-middleware/README.md) |
| `backend (0613)/hello-api-full-middleware-ts` | Express routers, middleware, and HTTP endpoints (TypeScript) | [API guide](backend%20%280613%29/hello-api-full-middleware-ts/README.md) |

## Running the examples

Each folder is a separate project; run commands from that project's directory.
For package-managed projects, install the declared dependencies with `pnpm
install` before using their scripts.

- `hello-arrays`, `hello-dom`, and `hello-vite` are Vite browser projects. Run
  `pnpm dev` and open the local URL printed by Vite; `pnpm build` creates a
  production build.
- `hello-astro` is an Astro site. Run `pnpm dev` to start its development
  server or `pnpm build` to build it. It requires Node.js 22.23.4 or newer and
  fetches Pokémon data from the PokeAPI for its home page.
- `static-pokedex` is an Astro site that generates a Pokémon list and static
  detail pages from PokéAPI. Run `pnpm dev` to start it or `pnpm build` to
  generate the pages; it also requires internet access and Node.js 22.23.4 or
  newer.
- `hello-functions` and `hello-clases` are static examples. Open their
  `index.html` files in a browser; `hello-clases` loads p5.js from a CDN and
  therefore needs network access.
- `hello-world-node` runs with Node.js; use `pnpm start`.
- Both `hello-api-full-middleware` variants are Express APIs that listen on
  port 3000. Run `pnpm dev` (or `pnpm start`) in the JavaScript project. In the
  TypeScript project, run `pnpm dev` for development, or run `pnpm build`
  before `pnpm start`.

## How to use the guides

The guides explain what each source file and example demonstrates, point out
important limits in the teaching code, and link to the relevant MDN reference.
Where an example extends the material beyond the class demonstration, it is
marked **EXTRA**. Browser and Node.js APIs are linked to their official
documentation; p5.js and Express-specific behavior is linked to their project
documentation.

## References

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [MDN JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)
- [MDN Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)
- [Node.js documentation](https://nodejs.org/docs/latest/api/)
