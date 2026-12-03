import Icon from './Icon.jsx'
import { noteColors } from '../utils/notes.js'

function NoteCard({ note, labels, onEdit, onPin, onArchive, onDelete, onUpdate }) {
  const toggleItem = (itemId) => {
    onUpdate(note.id, {
      checklist: note.checklist.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item,
      ),
    })
  }

  const changeColor = (color) => onUpdate(note.id, { color })

  return (
    <article
      className={`note-card color-${note.color || 'default'} ${note.pinned ? 'is-pinned' : ''}`}
      onClick={() => onEdit(note)}
    >
      <div className="note-card-topline">
        {note.labels.length > 0 && (
          <div className="note-card-labels">
            {note.labels.filter((label) => labels.includes(label)).map((label) => <span className="note-label" key={label}>{label}</span>)}
          </div>
        )}
        <button
          type="button"
          className={`card-pin ${note.pinned ? 'active' : ''}`}
          aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
          title={note.pinned ? 'Unpin note' : 'Pin note'}
          onClick={(event) => { event.stopPropagation(); onPin(note.id) }}
        >
          <Icon name="pin" size={18} />
        </button>
      </div>
      {note.title && <h3>{note.title}</h3>}
      {note.content && <p className="note-content">{note.content}</p>}
      {note.checklist.length > 0 && (
        <div className="card-checklist">
          {note.checklist.slice(0, 5).map((item) => (
            <button
              type="button"
              className="card-checklist-item"
              key={item.id}
              onClick={(event) => { event.stopPropagation(); toggleItem(item.id) }}
            >
              <span className={`check-toggle ${item.checked ? 'checked' : ''}`}>{item.checked && <Icon name="check" size={13} />}</span>
              <span className={item.checked ? 'item-checked' : ''}>{item.text}</span>
            </button>
          ))}
          {note.checklist.length > 5 && <span className="more-items">+{note.checklist.length - 5} more</span>}
        </div>
      )}
      <div className="note-card-actions" onClick={(event) => event.stopPropagation()}>
        <div className="card-color-control">
          <button type="button" className="card-action" aria-label="Change note color" title="Change note color">
            <Icon name="palette" size={17} />
          </button>
          <div className="card-color-popover" role="group" aria-label="Note colors">
            {noteColors.map((option) => (
              <button
                type="button"
                key={option.value}
                className={`color-swatch color-${option.value} ${note.color === option.value ? 'selected' : ''}`}
                aria-label={`${option.name} background`}
                title={option.name}
                onClick={() => changeColor(option.value)}
              />
            ))}
          </div>
        </div>
        <button type="button" className="card-action" aria-label={note.archived ? 'Unarchive note' : 'Archive note'} title={note.archived ? 'Unarchive' : 'Archive'} onClick={() => onArchive(note.id)}>
          <Icon name="archiveSmall" size={17} />
        </button>
        <button type="button" className="card-action" aria-label="Delete note" title="Delete note" onClick={() => onDelete(note.id)}>
          <Icon name="trash" size={17} />
        </button>
      </div>
    </article>
  )
}

export default NoteCard
