import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// A gray background and light gray text instead of pure black and pure white.
// On a VA panel the slowest changes are those from or to pure black, and
// overdrive has no room to speed up a change to pure white, so light text
// on black leaves a gray-brown trail while scrolling. These grays give the
// panel that room. Dark only: the app stays dark even when macOS turns light.
const { theme, problems } = makeColors({
  label: 'Gray for Claude',
  only: 'dark',
  // Code blocks in VS Code's own dark colors; the app keeps its own if it
  // does not offer this name.
  codeTheme: { dark: 'dark-plus' },
  dark: {
    gray: {
      anchors: {
        // Softer option, closer to the app's own contrast: #1a1a1a, #1f1f1f,
        // #232323, #272727, with text #e2e2e2, #bcbcbc, #8f8f8f.
        'surface-0': '#1e1e1e',
        'surface-1': '#232323',
        'surface-2': '#282828',
        'surface-3': '#2b2b2b',
        'text-primary': '#d0d0d0',
        'text-secondary': '#b0b0b0',
        'text-muted': '#949494',
      },
    },
  },
})

const COLORS: ThemeSetArgs = { colors: theme }

// Like a terminal: a monospaced font (the app offers only a generic one,
// not a named font), 14 points, a little heavier so thin strokes keep
// their brightness while scrolling.
const LOOK: ThemeSetArgs = {
  ...COLORS,
  style: {
    Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 22, fontWeight: 'medium' },
    Heading: { fontFamily: ['mono'] },
    ToolUse: { fontFamily: ['mono'] },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    } catch (error) {
      // A build that refuses the style still gets the colors.
      $.ui.log(String(error))
      await $.theme.set(COLORS)
    }

    return next(e)
  })
}
