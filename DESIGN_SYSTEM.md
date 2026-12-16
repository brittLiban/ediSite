# Design system

Use app/style.css variables. Dusky Green #004F46 and Ivory Buff #EBD3A2 come from the contemporary [Wada catalog](https://wada.ink/colors/dusky-green) and exploration of [Sanzo Colors](https://sanzocolors.com/). Treat these as digital interpretations. Deep slate #112F2C anchors text, mint #B4CDC2 marks diagram layers and paper #F8F6EF provides the background. Use buff on dark surfaces and dark text on buff. Keep the two-tone focus outline and written error messages with --error.

Self-hosted Manrope Variable carries headings and body text. IBM Plex Mono marks captions. Fontsource packages include OFL terms. Retain the licenses when redistributing. Layouts use a centered 87% measure with a 1344px maximum and split grids that stack at 850px. The 580px breakpoint turns process diagrams vertically. Motion is limited to optional hover transitions.

Local WebP derivatives come from Pexels [port](https://www.pexels.com/photo/1427107/), [farm](https://www.pexels.com/photo/2886937/) and [dock](https://www.pexels.com/photo/2226458/). Review [license](https://www.pexels.com/license/) when replacing them. Supply a mobile crop ending in -sm and update the picture elements, dimensions, image descriptions and social preview in lib/site.ts. Keep the hero decorative and check contrast over the brightest area.
