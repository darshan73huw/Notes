export const noteColors = [
  { name: 'Default', value: 'default' },
  { name: 'Rose', value: 'rose' },
  { name: 'Peach', value: 'peach' },
  { name: 'Butter', value: 'butter' },
  { name: 'Mint', value: 'mint' },
  { name: 'Sky', value: 'sky' },
  { name: 'Lilac', value: 'lilac' },
]

export function createId() {
  return globalThis.crypto?.randomUUID?.() || `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export const starterNotes = [
  {
    id: 'welcome-note',
    title: 'A little hello 👋',
    content: 'Welcome to your new little corner of the internet. A place to catch thoughts before they float away.',
    checklist: [],
    labels: ['Personal'],
    color: 'butter',
    pinned: true,
    archived: false,
    createdAt: Date.now() - 172800000,
  },
  {
    id: 'weekend-note',
    title: 'Weekend reset',
    content: '',
    checklist: [
      { id: 'reset-1', text: 'Pick up fresh flowers', checked: true },
      { id: 'reset-2', text: 'Make that lemon pasta', checked: false },
      { id: 'reset-3', text: 'Read one more chapter', checked: false },
    ],
    labels: ['Personal'],
    color: 'rose',
    pinned: false,
    archived: false,
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'project-note',
    title: 'The project, in a nutshell',
    content: 'Make it feel simple. Make it feel human. Start with the one thing that matters most, then take it from there.',
    checklist: [],
    labels: ['Work'],
    color: 'mint',
    pinned: false,
    archived: false,
    createdAt: Date.now() - 43200000,
  },
  {
    id: 'study-note',
    title: 'Tiny reminder',
    content: 'You don’t have to do it all today. Just the next small thing.',
    checklist: [],
    labels: ['Study'],
    color: 'lilac',
    pinned: false,
    archived: false,
    createdAt: Date.now() - 3600000,
  },
]
