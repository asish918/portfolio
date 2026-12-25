<div align="center">

<a href="https://asish918.github.io/portfolio/"><img src="public/og.png" width="760" alt="A laptop on green hills. Its keyboard spells Asish Mahapatra and its screen says: hey, I'm Asish." /></a>

<br />

<kbd>&nbsp;A&nbsp;</kbd> <kbd>&nbsp;S&nbsp;</kbd> <kbd>&nbsp;I&nbsp;</kbd> <kbd>&nbsp;S&nbsp;</kbd> <kbd>&nbsp;H&nbsp;</kbd>

**A portfolio disguised as a laptop, sitting in a landscape where a whole day passes as you scroll.**

### [Open the laptop →](https://asish918.github.io/portfolio/)

</div>

```console
~ ❯ whoami
asish mahapatra, senior software engineer.
builds fast, weird, well-made things.

~ ❯ ls
about/  career/  toolbox/  contact/  secrets.env

~ ❯ sudo hire asish
[sudo] password for recruiter: ********
Access granted. Excellent choice.
```

## The tour

| | |
|---|---|
| <img src=".github/images/about.png" alt="The About window beside four small cards: coffee, a bug, a clock and a vim cursor" /> | **Morning. About.**<br />Sip the coffee. Try to squash the bug. Press "kinda flashy" and find out. |
| <img src=".github/images/career-noon.png" alt="A snowy floating island with a robot, a crane and a campfire standing on it" /> | **Noon to night. Career.**<br />Every role is a floating island, every project a landmark, and the work is written in the rock. A small keycap walks across, then parachutes back a year. |
| <img src=".github/images/career-dusk.png" alt="A forest island at dusk with a hiring booth, a radio tower and a hot-air balloon" /> | **Dusk.**<br />Yes, the balloon is carrying a server rack. That project went serverless. |
| <img src=".github/images/toolbox.png" alt="A file browser window full of technology logos on keycaps, under a starry sky" /> | **Night. Toolbox.**<br />A file browser full of keycaps. Filter it by folder. |

Then the sun comes up and there's an email waiting to be written.

## Keyboard shortcuts

| Key | What it does |
|---|---|
| <kbd>j</kbd> <kbd>k</kbd> | Next stop, previous stop |
| <kbd>g</kbd> <kbd>g</kbd> and <kbd>G</kbd> | Top and bottom, as nature intended |
| <kbd>/</kbd> or <kbd>⌘</kbd> <kbd>K</kbd> | Jump to anything |
| any letter | Presses that key on the laptop |
| the speaker key | Turns on the clacking. Headphones recommended, colleagues permitting |

`:q` does not work. There's still a contact section to see.

## Run it

You need Node 26 and pnpm.

```console
~ ❯ pnpm install
~ ❯ pnpm dev
```

| Command | |
|---|---|
| `pnpm build` | Type-checks, bundles, and prerenders to `dist/` |
| `pnpm preview` | Serves that build |
| `pnpm test` and `pnpm lint` | What CI runs before every deploy |
| `pnpm readme <folder>` | Redraws my GitHub profile README into a clone of `asish918/asish918` |
| `pnpm og` | Redraws the share image from the real hero. Build first |

## Under the lid

- **React, TypeScript and Vite**, prerendered to static HTML, so the page reads fine without JavaScript.
- **Plain CSS** for the scenery, the laptop's perspective and the flying keys. No animation library.
- **SVG drawn in code** for every landmark, tree and cloud.
- **A synthesised key switch.** No audio files: each clack is a snap, a bottom-out and a release, generated in [`sound.ts`](src/sound.ts). A test makes sure it never turns back into a drum.
- **Reduced motion respected.** The islands stay, and the parachuting stops.

## Where things live

| To change | Edit |
|---|---|
| Roles, projects, tools, links | [`src/data/career.ts`](src/data/career.ts) |
| A project's landmark | [`src/components/Landmarks.tsx`](src/components/Landmarks.tsx) |
| A technology's icon | [`src/components/ToolIcon.tsx`](src/components/ToolIcon.tsx) |
| What the terminal answers | [`src/components/Terminal.tsx`](src/components/Terminal.tsx) |
| The time of day | `.scenery[data-scene]` in [`src/styles.css`](src/styles.css) |
| The resume | `public/asish-mahapatra-resume.pdf` |

Add a project without a landmark, or a technology without an icon, and `pnpm test` will tell you. The reasoning behind the look is in [`DESIGN.md`](DESIGN.md).

Pushing to `main` deploys to GitHub Pages. Hosting it elsewhere? Build with `SITE_URL=https://your.site/` so shared links keep their preview image.

## Credits

Logos from [Iconify's "logos" set](https://icon-sets.iconify.design/logos/) (CC0) and [Devicon](https://devicon.dev) (MIT). Interface icons from [Lucide](https://lucide.dev). Set in [National Park](https://fontsource.org/fonts/national-park).

<div align="center">
<br />

Built with too much ❤️ for tech and ☕ in Bengaluru. <kbd>:wq</kbd>

</div>
