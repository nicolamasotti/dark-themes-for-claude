# Gray theme for Claude

A gray dark theme for the Claude desktop app. It replaces the near-black background and near-white text with a dark gray (`#1e1e1e`) and a light gray (`#d0d0d0`), and sets a monospaced font for messages.

This is an unofficial theme, not made or endorsed by Anthropic.

## Why

On a VA monitor, light text moving over a black background turns gray-brown for a moment while you scroll, then goes back to white when you stop. Each pixel needs time to change color, and the slowest changes are the ones that start from pure black. A thin letter stays on a pixel for only a frame or two, so the pixel never reaches white before the letter moves on.

Monitors speed these changes up with overdrive, which pushes each pixel a little past its target. Between pure black and pure white there is nothing past the target, so overdrive can't help. A dark gray background and a light gray text leave it that room, and the trail gets much shorter. The same colors work well in a terminal or in VS Code.

## What it changes

- **Background and surfaces:** `#1e1e1e` for the page, `#232323`, `#282828` and `#2b2b2b` for cards, panels and menus.
- **Text:** `#d0d0d0`, with `#b0b0b0` for secondary text and `#949494` for hints.
- **Font:** messages, headings and tool rows use the app's monospaced font at 14 points, medium weight. Thicker strokes keep their brightness better while scrolling.
- **Code blocks:** VS Code's Dark+ colors, where the app offers them.
- **Dark only:** the app stays dark even when your system switches to light.

It themes Claude Code sessions in the desktop app. Permission prompts, questions and the message box keep the app's own look, and the terminal draws no themes.

## Install

At the prompt of a Claude Code session in a terminal:

```
/plugin install gray-theme-for-claude --marketplace nicolamasotti/gray-theme-for-claude
```

Answer `y` to add the marketplace, then pick a scope. The user scope applies it to every session.

From a shell:

```bash
claude plugin install gray-theme-for-claude --marketplace nicolamasotti/gray-theme-for-claude
```

In the desktop app, where `/plugin` doesn't run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `nicolamasotti/gray-theme-for-claude`, then **Add plugin**.

## Customize

All colors and the font are in [`hooks/register.ts`](hooks/register.ts). If the text looks too faded, a softer set closer to the app's own contrast is in the comments there: background `#1a1a1a` and text `#e2e2e2`.

## Uninstall

Remove it from the `/plugin` menu, or run:

```bash
claude plugin uninstall gray-theme-for-claude
```

## License

MIT, see [LICENSE](LICENSE). The two helper files `hooks/make-colors.js` and `hooks/make-colors.d.ts` are not covered by it: they are copied unchanged from Claude Code's plugin authoring kit, which asks mods to ship them as they are.
