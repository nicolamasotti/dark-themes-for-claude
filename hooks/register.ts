import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dark looks that keep pure black and pure white out. On a VA panel the
// slowest changes are those from or to pure black, and overdrive has no room
// to speed up a change to pure white, so light text on black leaves a
// gray-brown trail while scrolling. Every look here is dark only: the app
// stays dark even when macOS turns light.

type Palette = Parameters<typeof makeColors>[0]
type Mode = NonNullable<Palette['dark']>
type Anchors = NonNullable<Mode['gray']>['anchors']

const palette = (
  label: string,
  // The code highlighting theme by name; the app keeps its own for a name it
  // does not offer.
  code: string,
  anchors: Anchors,
  roles?: Palette['roles'],
  git?: Mode['git'],
): Palette => ({
  label,
  only: 'dark',
  codeTheme: { dark: code },
  ...(roles === undefined ? {} : { roles }),
  dark: { gray: { anchors }, ...(git === undefined ? {} : { git }) },
})

// Each palette takes a popular editor theme's page, text and accent colors.
// Where a theme's own text is too faint for the app's contrast check (its
// comments, mostly, and One Dark's and GitHub Dimmed's body text), it takes
// the theme's own brighter text color or a lighter shade of the same hue. An anchor
// left out is filled in from the others.
const PALETTES = {
  // One neutral gray, as in a plain terminal profile. Softer option, closer
  // to the app's own contrast: #1a1a1a, #1f1f1f, #232323, #272727, with text
  // #e2e2e2, #bcbcbc, #8f8f8f.
  gray: palette('Gray for Claude', 'dark-plus', {
    'surface-0': '#1e1e1e',
    'surface-1': '#232323',
    'surface-2': '#282828',
    'surface-3': '#2b2b2b',
    'text-primary': '#d0d0d0',
    'text-secondary': '#b0b0b0',
    'text-muted': '#949494',
  }),
  // VS Code's "Dark (Visual Studio)": the page and text are its editor's, the
  // cards its sidebar's, the panels its tab bar's and the menus its activity
  // bar's; links and buttons take its blue.
  'vs-dark': palette(
    'VS Dark for Claude',
    'dark-plus',
    {
      'surface-0': '#1e1e1e',
      'surface-1': '#252526',
      'surface-2': '#2d2d2d',
      'surface-3': '#333333',
      'text-primary': '#d4d4d4',
      'text-secondary': '#bbbbbb',
      'text-muted': '#9d9d9d',
    },
    { accent: '#007acc', danger: '#f48771', success: '#89d185', warning: '#cca700', pro: '#c586c0' },
    { added: '#81b88b', removed: '#f48771', modified: '#e2c08d', conflicting: '#e4676b' },
  ),
  'one-dark': palette(
    'One Dark for Claude',
    'one-dark-pro',
    {
      'surface-0': '#282c34',
      'surface-1': '#2c313a',
      'surface-2': '#323842',
      'surface-3': '#363c47',
      'text-primary': '#d7dae0',
      'text-secondary': '#b6bdca',
      'text-muted': '#9da5b4',
    },
    { accent: '#61afef', danger: '#e06c75', success: '#98c379', warning: '#e5c07b', pro: '#c678dd' },
  ),
  dracula: palette(
    'Dracula for Claude',
    'dracula',
    {
      'surface-0': '#282a36',
      'surface-1': '#2d2f3d',
      'surface-2': '#323444',
      'surface-3': '#373948',
      'text-primary': '#f8f8f2',
      'text-muted': '#a2aacb',
    },
    { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
  ),
  'tokyo-night': palette(
    'Tokyo Night for Claude',
    'tokyo-night',
    {
      'surface-0': '#1a1b26',
      'surface-1': '#1f2335',
      'surface-2': '#24283b',
      'surface-3': '#292e42',
      'text-primary': '#c0caf5',
      'text-secondary': '#a9b1d6',
      'text-muted': '#8189b0',
    },
    { accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7' },
  ),
  // Catppuccin Mocha.
  catppuccin: palette(
    'Catppuccin for Claude',
    'catppuccin-mocha',
    {
      'surface-0': '#1e1e2e',
      'surface-1': '#252536',
      'surface-2': '#2b2c3e',
      'surface-3': '#313244',
      'text-primary': '#cdd6f4',
      'text-secondary': '#bac2de',
      'text-muted': '#9399b2',
    },
    { accent: '#cba6f7', danger: '#f38ba8', success: '#a6e3a1', warning: '#f9e2af', pro: '#f5c2e7' },
  ),
  nord: palette(
    'Nord for Claude',
    'nord',
    {
      'surface-0': '#2e3440',
      'surface-1': '#333a47',
      'surface-2': '#383f4d',
      'surface-3': '#3b4252',
      'text-primary': '#d8dee9',
      'text-muted': '#a3adc0',
    },
    { accent: '#88c0d0', danger: '#bf616a', success: '#a3be8c', warning: '#ebcb8b', pro: '#b48ead' },
  ),
  // Gruvbox dark, medium contrast.
  gruvbox: palette(
    'Gruvbox for Claude',
    'gruvbox-dark-medium',
    {
      'surface-0': '#282828',
      'surface-1': '#2d2b2a',
      'surface-2': '#32302f',
      'surface-3': '#363433',
      'text-primary': '#ebdbb2',
      'text-secondary': '#d5c4a1',
      'text-muted': '#a89984',
    },
    { accent: '#fabd2f', danger: '#fb4934', success: '#b8bb26', warning: '#fe8019', pro: '#d3869b' },
  ),
  'rose-pine': palette(
    'Rosé Pine for Claude',
    'rose-pine',
    {
      'surface-0': '#191724',
      'surface-1': '#1f1d2e',
      'surface-2': '#24223a',
      'surface-3': '#26233a',
      'text-primary': '#e0def4',
      'text-muted': '#908caa',
    },
    { accent: '#c4a7e7', danger: '#eb6f92', success: '#9ccfd8', warning: '#f6c177', pro: '#ebbcba' },
  ),
  // Kanagawa Wave.
  kanagawa: palette(
    'Kanagawa for Claude',
    'kanagawa-wave',
    {
      'surface-0': '#1f1f28',
      'surface-1': '#25252f',
      'surface-2': '#2a2a37',
      'text-primary': '#dcd7ba',
      'text-muted': '#a6a28c',
    },
    { accent: '#7e9cd8', danger: '#e46876', success: '#98bb6c', warning: '#e6c384', pro: '#957fb8' },
  ),
  // GitHub's dimmed dark theme. Its default dark theme is near black
  // (#0d1117), which is what a VA panel smears most, so it is left out.
  'github-dimmed': palette(
    'GitHub Dimmed for Claude',
    'github-dark-dimmed',
    {
      'surface-0': '#22272e',
      'surface-1': '#2d333b',
      'surface-2': '#2d333b',
      'surface-3': '#323942',
      'text-primary': '#cdd9e5',
      'text-muted': '#9eabb9',
    },
    { accent: '#539bf5', danger: '#e5534b', success: '#57ab5a', warning: '#c69026', pro: '#986ee2' },
  ),
} satisfies Record<string, Palette>

type LookName = keyof typeof PALETTES

// Like a terminal: a monospaced font (the app offers only a generic one,
// not a named font), 14 points, a little heavier so thin strokes keep
// their brightness while scrolling.
const TYPE = {
  Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 22, fontWeight: 'medium' },
  Heading: { fontFamily: ['mono'] },
  ToolUse: { fontFamily: ['mono'] },
} as const

// What a look adds to the type. VS Dark puts your messages in a box like a
// VS Code input field: square corners, the sidebar's gray, a thin border.
const STYLES: Partial<Record<LookName, ThemeSetArgs['style']>> = {
  'vs-dark': {
    ...TYPE,
    UserMessage: { backgroundColor: '#252526', borderColor: '#3c3c3c', borderWidth: 1, radius: 2 },
  },
}

const NAMES = Object.keys(PALETTES) as LookName[]
// The look a session gets until the person chooses one with the command.
const DEFAULT: LookName = 'vs-dark'
const COMMAND = 'app-theme'
// The person's choice, kept across sessions.
const KEY = 'look'

const isLookName = (value: unknown): value is LookName =>
  typeof value === 'string' && (NAMES as string[]).includes(value)

const chosen = async ($: EngineInterface): Promise<LookName> => {
  const stored = await $.store.get(KEY)

  return isLookName(stored) ? stored : DEFAULT
}

// The colors are made when a look is first painted, not all at once at load.
const made = new Map<LookName, ReturnType<typeof makeColors>>()

const paint = async ($: EngineInterface, name: LookName): Promise<void> => {
  const colors = made.get(name) ?? makeColors(PALETTES[name])
  made.set(name, colors)
  const unpainted = colors.problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }
  try {
    const set = await $.theme.set({ colors: colors.theme, style: STYLES[name] ?? TYPE })

    $.ui.status(set.isDrawn ? undefined : set.reason)
  } catch (error) {
    // A build that refuses the style still gets the colors.
    $.ui.log(String(error))
    await $.theme.set({ colors: colors.theme })
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'app-theme',
      description: `Switch the app's look: ${NAMES.join(', ')}`,
    })
    await paint($, await chosen($))

    return next(e)
  })

  on('command.run', { command: 'app-theme' }, async ($, e) => {
    const wanted = e.args.trim()
    const choices = `/${COMMAND} followed by ${NAMES.join(', ')}`

    try {
      if (wanted === '') {
        return { text: `Chosen look: ${await chosen($)}. To change it: ${choices}.`, isTextDisplayOnly: true }
      }
      if (!isLookName(wanted)) {
        return { text: `No look named "${wanted}". Choose one: ${choices}.`, isTextDisplayOnly: true }
      }
      await $.store.set(KEY, wanted)
      await paint($, wanted)

      return { text: `Look set to ${wanted}, here and in new sessions.`, isTextDisplayOnly: true }
    } catch (error) {
      return { text: `The look did not change: ${String(error)}`, isTextDisplayOnly: true }
    }
  })
}
