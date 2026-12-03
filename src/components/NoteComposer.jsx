import { useState } from 'react'
import Icon from './Icon.jsx'
import { createId, noteColors } from '../utils/notes.js'

function NoteComposer({ labels, initialNote, onSave, onCancel }) {
  const [title, setTitle] = useState(initialNote?.title || '')
  const [content, setContent] = useState(initialNote?.content || '')
  const [checklistMode, setChecklistMode] = useState(Boolean(initialNote?.checklist?.length))
  const [checklist, setChecklist] = useState(initialNote?.checklist || [])
  const [noteLabels, setNoteLabels] = useState(initialNote?.labels || [])
  const [color, setColor] = useState(initialNote?.color || 'default')
  const [showColors, setShowColors] = useState(false)

  const updateChecklistItem = (id, changes) => {
    setChecklist((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item))
  }

  const addChecklistItem = () => setChecklist((current) => [...current, { id: createId(), text: '', checked: false }])

  const save = () => {
    const cleanChecklist = checklist.filter((item) => item.text.trim())
      .map((item) => ({ ...item, text: item.text.trim() }))
    if (!title.trim() && !content.trim() && cleanChecklist.length === 0) {
      onCancel()
      return
    }
    onSave({
      title: title.trim(),
      content: checklistMode ? '' : content.trim(),
      checklist: checklistMode ? cleanChecklist : [],
      labels: noteLabels,
      color,
    })
  }

  return (
    <div className={`note-composer color-${color}`}>
      <input
        className="composer-title"
        placeholder="Title"
        aria-label="Note title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      {checklistMode ? (
        <div className="composer-checklist">
          {checklist.map((item) => (
            <div className="checklist-row" key={item.id}>
              <button
                type="button"
                aria-label={item.checked ? 'Mark item incomplete' : 'Mark item complete'}
                className={`check-toggle ${item.checked ? 'checked' : ''}`}
                onClick={() => updateChecklistItem(item.id, { checked: !item.checked })}
              >
                {item.checked && <Icon name="check" size={14} />}
              </button>
              <input
                aria-label="Checklist item"
                className={item.checked ? 'item-checked' : ''}
                placeholder="List item"
                value={item.text}
                onChange={(event) => updateChecklistItem(item.id, { text: event.target.value })}
              />
              <button type="button" className="icon-button remove-item" aria-label="Remove item" onClick={() => setChecklist((current) => current.filter((entry) => entry.id !== item.id))}>
                <Icon name="close" size={15} />
              </button>
            </div>
          ))}
          <button className="add-checklist-item" type="button" onClick={addChecklistItem}><Icon name="plus" size={16} /> Add item</button>
        </div>
      ) : (
        <textarea
          className="composer-content"
          placeholder="Write something down..."
          aria-label="Note content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={3}
        />
      )}
      <div className="composer-labels">
        {labels.map((label) => (
          <button
            type="button"
            key={label}
            className={`label-chip ${noteLabels.includes(label) ? 'selected' : ''}`}
            onClick={() => setNoteLabels((current) => current.includes(label) ? current.filter((item) => item !== label) : [...current, label])}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="composer-bottom">
        <div className="composer-tools">
          <button type="button" className="icon-button" aria-label={checklistMode ? 'Switch to text note' : 'Create checklist'} title={checklistMode ? 'Switch to text note' : 'Create checklist'} onClick={() => setChecklistMode((mode) => !mode)}>
            <Icon name={checklistMode ? 'notes' : 'checklist'} size={19} />
          </button>
          <div className="color-control">
            <button type="button" className="icon-button" aria-label="Choose note color" title="Choose note color" onClick={() => setShowColors((visible) => !visible)}>
              <Icon name="palette" size={19} />
            </button>
            {showColors && (
              <div className="color-popover" role="group" aria-label="Note colors">
                {noteColors.map((option) => (
                  <button
                    type="button"
                    key={option.value}
                    className={`color-swatch color-${option.value} ${color === option.value ? 'selected' : ''}`}
                    title={option.name}
                    aria-label={`${option.name} background`}
                    onClick={() => { setColor(option.value); setShowColors(false) }}
                  />
                ))}
              </div>
            )}
          </div>
          <span className="composer-hint">{initialNote ? 'Last edited just now' : 'Just start typing'}</span>
        </div>
        <div className="composer-actions">
          <button type="button" className="cancel-button" onClick={onCancel}>Cancel</button>
          <button type="button" className="save-button" onClick={save}>Done</button>
        </div>
      </div>
    </div>
  )
}

export default NoteComposer
