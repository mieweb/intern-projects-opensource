# Internship site

The public [internship guide](https://mieweb.github.io/intern-projects-opensource/) is built from the repository’s Markdown. Edit the guide in `instructions.md`, the project catalog in the root `README.md`, the blank charter in `working-backwards.md`, research resources in `papers.md`, and the proposal guide in `propose.md`. Keep the divider above the blank charter so the copy button and download exclude the instructions.

## Reviewing and publishing project proposals

Edit the AI interview prompt in the fenced text block under [Develop your idea with AI](../propose.md#develop-your-idea-with-ai). The site copies that block as plain text. Keep its questions aligned with the GitHub form and preserve the heading so the form links back to the prompt.

1. **Intake.** The [public instructions](../propose.md) link to the [GitHub issue form](../.github/ISSUE_TEMPLATE/project-proposal.yml). The form applies `project-proposal`. Check the [open proposals](https://github.com/mieweb/intern-projects-opensource/issues?q=is%3Aissue+is%3Aopen+label%3Aproject-proposal) for new ideas. GitHub reads issue forms from the default branch.
2. **Review.** Ask a reviewer familiar with the relevant program to discuss the intended user, feasible first result, and open-source fit in the ticket. Request revisions there. If declining or combining proposals, explain why and link any related ticket before closing.
3. **Acceptance.** A maintainer records the approved title, public summary, program, and first contribution in a comment and adds `accepted`. If the scope changes, remove `accepted` and review the changes before publication.
4. **Publication.** The website agent uses the [accepted proposals](https://github.com/mieweb/intern-projects-opensource/issues?q=is%3Aissue+is%3Aopen+label%3Aproject-proposal+label%3Aaccepted). Check both labels and use the maintainer’s approved text. Add or update an entry in the [root README](../README.md#project-ideas) and link back to the ticket. Choose an existing subject category such as `## Developer Tools & APIs` or `## BioNanomics`. Reserve `## MIE` and `## Project ideas` for navigation. For an idea without a repository, use a level-four heading like the [BioNanomics examples](../README.md#ideas-from-current-research).
5. **Verification.** Build the site as described below. Find the listing by title in search and check its ticket link. Once the updated catalog is live, link the listing in the ticket and close it.

The labels identify the handoff to the website agent. The workflows here build Pages from `main` and refresh eligible repositories weekly. Neither workflow publishes issue text directly.

## Preview locally

From this directory, use Node.js 24 and run the following commands.

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:8000/) and rebuild after edits. The build writes the HTML pages, downloadable blank charter, assets, and font licenses to `dist/`. GitHub Actions builds pull requests for validation. It publishes from `main` after a push or a successful scheduled catalog refresh. To republish manually, run **Publish internship guide** on `main`.

The site uses local copies of DM Sans and Newsreader from Fontsource under the SIL Open Font License. Search, filters, and copying the template run in the browser. The site does not collect application data.

## Link previews

Each page includes a title, description, canonical URL, Open Graph metadata, and large-image card tags in the generated HTML. The pages share [a 1200 × 630 JPEG](internships.jpg) and [a 180 × 180 touch icon](apple-touch-icon.png) based on [the site mark](mark.svg). If you move the site to a different domain or path, update `siteURL` in `build.mjs` so preview services can fetch the image.

<details>
<summary>Illustration credits</summary>

The built-in image generation tool created the illustrations. The two program images are served as WebP and the combined share image as JPEG.

**[MIE robotics](robotics.webp)**

> Original editorial illustration for the right half of a university internship website. Landscape 3:2. Two enthusiastic college-age engineering students at a workbench leaning in together, absorbed in assembling a small wheeled robotic rover with a sensor on top. One young woman with dark wavy hair in a loose high bun in a bright teal rolled-up shirt delicately adjusting a wire on the rover, the other a young man with dark skin and short curly hair in a deep ultramarine shirt looking over an open laptop toward the robot. Natural expressive friendly faces, accurate hands. A few very light pencil engineering sketches of gears, sparks and orbital arcs, open sketchbook and a tool on the table. Distinctive handmade editorial screenprint style for a contemporary science magazine, dry ink grain, loosely drawn dark navy contours, bold off-register color shapes, crisp navy and ultramarine ink shadows, saturated teal, mint and warm orange accents. Compact unified vignette isolated on pure white with loose free edges, completely visible including robot, students and tabletop, 4 percent clear white margin around the perimeter. No room or rectangular background, no printed text, no letters or numbers, no logos or watermark, no gradient, no realism, no stock vector look.

**[BioNanomics microscopy](microscopy.webp)** used the robotics illustration as its style reference.

> Create a matching companion illustration for a BioNanomics internship. Use the supplied robotics illustration ONLY as the visual style, scale, palette, texture, framing and white backdrop reference. Output only the NEW lab vignette, in landscape 3:2 format. An engaged college-age woman with medium brown skin, dark hair pulled back into a low ponytail, white lab coat over a teal shirt, looking to the right with one eye aligned to the eyepiece of a large unmistakable compound laboratory microscope. Show her in profile leaning in from the left, hand on the focus knob. Microscope is the hero in the center-right with a dark navy and teal curved arm, realistic objectives, stage and base. Just above and behind it at the upper right, a prominent round magnified view of a few beautiful mint and teal cells with deep ultramarine nuclei and orange details, like a hand-drawn microscopy inset. Orange brushstroke lab bench, glass slides and a couple of little glass vials in the foreground. One person, one microscope. Silhouette must read even at thumbnail scale. Match the reference’s handmade editorial screenprint, expressive brushy dark navy contours, natural ink grain, saturated teal and cobalt blue with warm orange accents. High apparent detail, no typography. Compact full-bleed vignette on pure white, subjects fill 96% of canvas with clean white at all edges. Keep entire head, microscope, inset and bench in frame. No border, text, logos, robots, laptops, or titles.

**[Link preview](internships.jpg)** used both program illustrations as references.

> Use the two provided illustrations to make one seamless, cohesive wide editorial illustration for a website link preview. Landscape aspect ratio 1.91:1 (1200 by 630). Keep the student, microscope and small circular cell inset from the first image on the LEFT, and both students, robot with wheels and laptop from the second image on the RIGHT. Bring the groups close together and connect them with a single continuous orange dry-brush workbench on a pure white field. Recompose as if three students were working side by side at a single table. No gap down the center. Preserve the identities, clothes, poses, and expressions of these same three students. Keep the microscope and the robot close to the center, with all three faces well inside the frame. Keep hands, devices, the robot and the microscope entirely visible. The subjects should fill the width and height of the wide frame with about 6% clear margin for cropping. Retain the reference artwork’s confident navy ink contours, expressive drawn faces, rich teal and cobalt, warm orange, tactile screenprint grain. A few tiny hand-drawn accent marks on white. Exactly three people. No text, lettering, branding, border, divider, panels or graphic layout. This should read as a single, charming illustration even when displayed as a very small thumbnail.

</details>
