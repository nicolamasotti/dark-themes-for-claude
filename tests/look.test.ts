import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const
const RUN = { command: 'app-theme', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const
const NAMES = [
  'gray',
  'vs-dark',
  'one-dark',
  'dracula',
  'tokyo-night',
  'catppuccin',
  'nord',
  'gruvbox',
  'rose-pine',
  'kanagawa',
  'github-dimmed',
]
const CHOICES = `/app-theme followed by ${NAMES.join(', ')}`

// Nothing sits beneath the mod: each hook here stands for the engine. The
// labels the mod paints, and the toasts it raises, land in the lists given.
const engine = (on: On, painted: string[], toasts: string[]): void => {
  on('command.register', () => ({ value: { command: 'app-theme' } }))
  on('theme.set', (_, e) => {
    painted.push(e.colors?.label ?? 'none')

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('ui.toast', (_, e) => {
    toasts.push(String(e.text))

    return { value: undefined }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
}

test('a session starts with vs-dark, and the command switches it and later sessions', async ($, on) => {
  const painted: string[] = []

  mock.store(on)
  engine(on, painted, [])

  await $.session.start(START)
  expect(painted).toEqual(['VS Dark for Claude'])

  const asked = await $.command.run({ ...RUN, args: '' })
  expect(asked.text).toBe(`Chosen look: vs-dark. To change it: ${CHOICES}.`)

  const refused = await $.command.run({ ...RUN, args: 'pink' })
  expect(refused.text).toBe(`No look named "pink". Choose one: ${CHOICES}.`)
  expect(painted).toEqual(['VS Dark for Claude'])

  const switched = await $.command.run({ ...RUN, args: ' nord ' })
  expect(switched.text).toBe('Look set to nord, here and in new sessions.')
  expect(painted).toEqual(['VS Dark for Claude', 'Nord for Claude'])

  // The choice outlives the session.
  await $.session.start(START)
  expect(painted).toEqual(['VS Dark for Claude', 'Nord for Claude', 'Nord for Claude'])
})

test('every look paints, with no warning that the app would refuse it', async ($, on) => {
  const painted: string[] = []
  const toasts: string[] = []

  mock.store(on)
  engine(on, painted, toasts)
  await $.session.start(START)

  for (const name of NAMES) {
    const ran = await $.command.run({ ...RUN, args: name })
    expect(ran.text).toBe(`Look set to ${name}, here and in new sessions.`)
  }
  expect(painted.length).toBe(NAMES.length + 1)
  expect(new Set(painted).size).toBe(NAMES.length)
  expect(toasts).toEqual([])
})

test('a style the build refuses still leaves the colors', async ($, on) => {
  const sets: boolean[] = []

  mock.store(on, { look: 'vs-dark' })
  on('command.register', () => ({ value: { command: 'app-theme' } }))
  on('theme.set', (_, e) => {
    sets.push(e.style !== undefined)
    if (e.style !== undefined) {
      return { deny: 'style is not supported' }
    }

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start(START)
  expect(sets).toEqual([true, false])
})
