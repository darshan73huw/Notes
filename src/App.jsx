import { useEffect, useMemo, useState } from 'react'
import Icon from './components/Icon.jsx'
import NoteCard from './components/NoteCard.jsx'
import NoteComposer from './components/NoteComposer.jsx'
import Sidebar from './components/Sidebar.jsx'
import { createId, starterNotes } from './utils/notes.js'
import './App.css'

const NOTES_KEY = 'little-notes-items'
const LABELS_KEY = 'little-notes-labels'
const THEME_KEY = 'little-notes-theme'
const starterLabels = ['Work', 'Personal', 'Study']

function readStorage(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error)
    return fallback
  }
}

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = readStorage(NOTES_KEY, null)
    return Array.isArray(saved) ? saved : starterNotes
  })
  const [labels, setLabels] = useState(() => {
    const saved = readStorage(LABELS_KEY, null)
    return Array.isArray(saved) ? saved : starterLabels
  })
  const [theme, setTheme] = useState(() => {
    const saved = window.localStorage.getItem(THEME_KEY)
    return saved === 'dark' || saved === 'light'
      ? saved
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
  })
  const [view, setView] = useState({ type: 'notes', value: '' })
  const [search, setSearch] = useState('')
  const [composerOpen, setComposerOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
    } catch (error) {
      console.error('Unable to save notes to local storage.', error)
    }
  }, [notes])

  useEffect(() => {
    try {
      window.localStorage.setItem(LABELS_KEY, JSON.stringify(labels))
      window.localStorage.setItem(THEME_KEY, theme)
    } catch (error) {
      console.error('Unable to save preferences to local storage.', error)
    }
  }, [labels, theme])

  const visibleNotes = useMemo(() => {
    const query = search.trim().toLowerCase()
    return notes.filter((note) => {
      const inView = view.type === 'archive'
        ? note.archived
        : view.type === 'label'
          ? !note.archived && note.labels.includes(view.value)
          : !note.archived
      const searchableText = `${note.title} ${note.content} ${note.checklist.map((item) => item.text).join(' ')}`
      return inView && (!query || searchableText.toLowerCase().includes(query))
    })
  }, [notes, search, view])
  const pinnedNotes = visibleNotes.filter((note) => note.pinned && view.type === 'notes')
  const otherNotes = visibleNotes.filter((note) => !pinnedNotes.includes(note))

  const changeView = (nextView) => {
    setView(nextView)
    setSearch('')
    setSidebarOpen(false)
  }

  const saveNote = (noteData) => {
    if (editingNote) {
      setNotes((current) =>
        current.map((note) =>
          note.id === editingNote.id ? { ...note, ...noteData, updatedAt: Date.now() } : note,
        ),
      )
    } else {
      setNotes((current) => [
        { ...noteData, id: createId(), pinned: false, archived: false, createdAt: Date.now() },
        ...current,
      ])
    }
    setComposerOpen(false)
    setEditingNote(null)
  }

  const startEditing = (note) => {
    setEditingNote(note)
    setComposerOpen(true)
  }

  const togglePin = (id) => {
    setNotes((current) => current.map((note) => note.id === id ? { ...note, pinned: !note.pinned } : note))
  }

  const toggleArchive = (id) => {
    setNotes((current) => current.map((note) => note.id === id ? { ...note, archived: !note.archived, pinned: false } : note))
  }

  const deleteNote = (id) => setNotes((current) => current.filter((note) => note.id !== id))

  const updateNote = (id, changes) => {
    setNotes((current) => current.map((note) => note.id === id ? { ...note, ...changes } : note))
  }

  const addLabel = (label) => {
    const cleanLabel = label.trim()
    if (cleanLabel && !labels.some((item) => item.toLowerCase() === cleanLabel.toLowerCase())) {
      setLabels((current) => [...current, cleanLabel])
    }
  }

  const heading = view.type === 'archive'
    ? 'Archive'
    : view.type === 'label'
      ? view.value
      : 'Notes'

  return (
    <div className={`app-shell theme-${theme}`} data-theme={theme}>
      <header className="topbar">
        <button
          className="icon-button menu-button"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <Icon name="menu" />
        </button>
        <button className="brand" type="button" onClick={() => changeView({ type: 'notes', value: '' })}>
          <span className="brand-mark"><Icon name="bulb" /></span>
          <span>mellow<span className="brand-light">notes</span></span>
        </button>
        <label className="search-box">
          <Icon name="search" />
          <input
            type="search"
            placeholder="Search your notes"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search notes"
          />
          {search && (
            <button type="button" className="icon-button search-clear" aria-label="Clear search" onClick={() => setSearch('')}>
              <Icon name="close" />
            </button>
          )}
        </label>
        <div className="topbar-actions">
          <span className="saved-indicator"><span /> All changes saved</span>
          <button
            className="icon-button theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
          </button>
          <span className="avatar" aria-label="Your profile">D</span>
        </div>
      </header>

      <div className="app-body">
        <Sidebar
          labels={labels}
          activeView={view}
          onChangeView={changeView}
          onAddLabel={addLabel}
          isOpen={sidebarOpen}
        />
        {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
        <main className="main-content">
          <div className="content-heading">
            <div>
              <p className="eyebrow">{view.type === 'archive' ? 'Tucked away for later' : 'A little space for your thoughts'}</p>
              <h1>{heading}<span className="note-count">{visibleNotes.length}</span></h1>
            </div>
            <button className="view-button" type="button" aria-label="Your notes are in grid view">
              <Icon name="grid" />
            </button>
          </div>

          {view.type === 'notes' && (
            <div className={`composer-wrap ${composerOpen ? 'is-open' : ''}`}>
              {composerOpen ? (
                <NoteComposer
                  key={editingNote?.id || 'new-note'}
                  labels={labels}
                  initialNote={editingNote}
                  onSave={saveNote}
                  onCancel={() => { setComposerOpen(false); setEditingNote(null) }}
                />
              ) : (
                <button className="composer-prompt" type="button" onClick={() => setComposerOpen(true)}>
                  <span>Take a note...</span>
                  <span className="composer-shortcuts">
                    <span aria-label="New checklist"><Icon name="checklist" /></span>
                    <span aria-label="New drawing"><Icon name="image" /></span>
                  </span>
                </button>
              )}
            </div>
          )}

          {visibleNotes.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><Icon name={search ? 'search' : view.type === 'archive' ? 'archive' : 'bulb'} /></span>
              <h2>{search ? 'No notes found' : view.type === 'archive' ? 'Your archive is empty' : 'Nothing here just yet'}</h2>
              <p>{search ? 'Try another search, or check your spelling.' : 'Capture a thought and it’ll be right here when you need it.'}</p>
              {!search && view.type === 'notes' && <button type="button" className="text-button" onClick={() => setComposerOpen(true)}>Create your first note <Icon name="arrowRight" /></button>}
            </div>
          ) : (
            <div className="notes-area">
              {pinnedNotes.length > 0 && (
                <section className="note-section">
                  <h2 className="section-label"><Icon name="pin" /> PINNED</h2>
                  <div className="notes-grid">
                    {pinnedNotes.map((note) => (
                      <NoteCard key={note.id} note={note} labels={labels} onEdit={startEditing}
                        onPin={togglePin} onArchive={toggleArchive} onDelete={deleteNote} onUpdate={updateNote} />
                    ))}
                  </div>
                </section>
              )}
              {otherNotes.length > 0 && (
                <section className="note-section">
                  {pinnedNotes.length > 0 && <h2 className="section-label">OTHERS</h2>}
                  <div className="notes-grid">
                    {otherNotes.map((note) => (
                      <NoteCard key={note.id} note={note} labels={labels} onEdit={startEditing}
                        onPin={togglePin} onArchive={toggleArchive} onDelete={deleteNote} onUpdate={updateNote} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
          <footer className="app-footer"><Icon name="sparkle" /> A quieter place for your busy mind.</footer>
        </main>
      </div>
    </div>
  )
}

export default App
