# Dark themes for Claude

Eleven dark themes for the Claude desktop app, after popular editor themes. You switch between them with one command. None of them uses pure black or pure white. They change colors and keep the app's own fonts.

This is an unofficial mod, not made or endorsed by Anthropic.

## Why

On a VA monitor, light text moving over a black background turns gray-brown for a moment while you scroll, then goes back to white when you stop. Each pixel needs time to change color, and the slowest changes are the ones that start from pure black. A thin letter stays on a pixel for only a frame or two, so the pixel never reaches white before the letter moves on.

Monitors speed these changes up with overdrive, which pushes each pixel a little past its target. Between pure black and pure white there is nothing past the target, so overdrive can't help. A dark gray background and light gray text leave it that room, and the trail gets much shorter. Every theme here keeps that room.

## The themes

| Name | After | Page | Text |
|---|---|---|---|
| `vs-dark` (the default) | VS Code's Dark (Visual Studio) | `#1e1e1e` | `#d4d4d4` |
| `gray` | a plain gray terminal profile | `#1e1e1e` | `#d0d0d0` |
| `one-dark` | One Dark Pro | `#282c34` | `#d7dae0` |
| `dracula` | Dracula | `#282a36` | `#f8f8f2` |
| `tokyo-night` | Tokyo Night | `#1a1b26` | `#c0caf5` |
| `catppuccin` | Catppuccin Mocha | `#1e1e2e` | `#cdd6f4` |
| `nord` | Nord | `#2e3440` | `#d8dee9` |
| `gruvbox` | Gruvbox dark, medium | `#282828` | `#ebdbb2` |
| `rose-pine` | Rosé Pine | `#191724` | `#e0def4` |
| `kanagawa` | Kanagawa Wave | `#1f1f28` | `#dcd7ba` |
| `github-dimmed` | GitHub Dark Dimmed | `#22272e` | `#cdd9e5` |

Each theme takes the original's page, text and accent colors, and its code highlighting where the app offers it. Some colors are lighter than the original's: the faintest text (comments, mostly) and the body text of One Dark and GitHub Dimmed, because the app refuses a theme whose text is too faint to read. GitHub's default dark theme is near black, so only its dimmed version is here. The app sets the lightness of link and button colors itself, so those can differ a little from the originals.

## Switching

In a Claude Code session in the desktop app:

```
/app-theme nord
```

The session changes at once, and sessions you start later open with the same theme. Sessions already open keep theirs until they restart. `/app-theme` alone tells you the chosen theme and lists the others.

The themes draw in the desktop and mobile apps. Permission prompts, questions, code blocks and the message box keep the app's own look, and the terminal draws no themes.

## Install

At the prompt of a Claude Code session in a terminal:

```
/plugin install dark-themes-for-claude --marketplace nicolamasotti/dark-themes-for-claude
```

Answer `y` to add the marketplace, then pick a scope. The user scope applies it to every session.

From a shell:

```bash
claude plugin install dark-themes-for-claude --marketplace nicolamasotti/dark-themes-for-claude
```

In the desktop app, where `/plugin` doesn't run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `nicolamasotti/dark-themes-for-claude`, then **Add plugin**.

## Customize

The themes are in [`hooks/register.ts`](hooks/register.ts), one entry each in `PALETTES`: a page color and up to three lighter surfaces, three text colors, and five role colors (accent, danger, success, warning and a fifth for highlights). To add a theme, add an entry; the command lists it at once. `DEFAULT` names the theme a session gets before anyone runs the command, and `STYLES` can shape a theme's rows, as VS Dark does with your messages.

`tests/look.test.ts` checks that every theme paints and that the command switches between them. Run it with `claude plugin test .`.

## Uninstall

Remove it from the `/plugin` menu, or run:

```bash
claude plugin uninstall dark-themes-for-claude
```

## License

MIT, see [LICENSE](LICENSE). The two helper files `hooks/make-colors.js` and `hooks/make-colors.d.ts` are not covered by it: they are copied unchanged from Claude Code's plugin authoring kit, which asks mods to ship them as they are. The color values follow the themes named above, which belong to their authors.
