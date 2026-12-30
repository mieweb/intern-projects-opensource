# Internship site

The public [internship guide](https://mieweb.github.io/intern-projects-opensource/) is built from the repository’s Markdown. Edit the guide in `instructions.md`, the project catalog in the root `README.md`, the blank charter in `working-backwards.md`, and research resources in `papers.md`. Keep the divider above the blank charter so the copy button and download exclude the instructions.

## Preview locally

From this directory, use Node.js 24 and run the following commands.

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:8000/) and rebuild after edits. The build writes only the four HTML pages, downloadable blank charter, assets, and font licenses to `dist/`. GitHub Actions builds pull requests for validation. It publishes from `main` after a push or a successful scheduled catalog refresh. To republish manually, run **Publish internship guide** on `main`.

The site uses local copies of DM Sans and Newsreader from Fontsource under the SIL Open Font License. Search, filters, and copying the template run in the browser. The site does not collect application data.

<details>
<summary>Illustration credits</summary>

The header illustration in [robotics.webp](robotics.webp) was created with the built-in image generation tool and compressed as WebP. The prompt follows.

> Original editorial illustration for the right half of a university internship website. Landscape 3:2. Two enthusiastic college-age engineering students at a workbench leaning in together, absorbed in assembling a small wheeled robotic rover with a sensor on top. One young woman with dark wavy hair in a loose high bun in a bright teal rolled-up shirt delicately adjusting a wire on the rover, the other a young man with dark skin and short curly hair in a deep ultramarine shirt looking over an open laptop toward the robot. Natural expressive friendly faces, accurate hands. A few very light pencil engineering sketches of gears, sparks and orbital arcs, open sketchbook and a tool on the table. Distinctive handmade editorial screenprint style for a contemporary science magazine, dry ink grain, loosely drawn dark navy contours, bold off-register color shapes, crisp navy and ultramarine ink shadows, saturated teal, mint and warm orange accents. Compact unified vignette isolated on pure white with loose free edges, completely visible including robot, students and tabletop, 4 percent clear white margin around the perimeter. No room or rectangular background, no printed text, no letters or numbers, no logos or watermark, no gradient, no realism, no stock vector look.

</details>
