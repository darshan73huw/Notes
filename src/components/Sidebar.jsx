import { useState } from 'react'
import Icon from './Icon.jsx'

function Sidebar({ labels, activeView, onChangeView, onAddLabel, isOpen }) {
  const [addingLabel, setAddingLabel] = useState(false)
  const [labelName, setLabelName] = useState('')

  const submitLabel = (event) => {
    event.preventDefault()
    if (labelName.trim()) onAddLabel(labelName)
    setLabelName('')
    setAddingLabel(false)
  }

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <nav className="side-nav" aria-label="Main navigation">
        <button
          type="button"
          className={`nav-item ${activeView.type === 'notes' ? 'active' : ''}`}
          onClick={() => onChangeView({ type: 'notes', value: '' })}
        >
          <Icon name="notes" /><span>Notes</span><span className="nav-count">✦</span>
        </button>
        <button
          type="button"
          className={`nav-item ${activeView.type === 'archive' ? 'active' : ''}`}
          onClick={() => onChangeView({ type: 'archive', value: '' })}
        >
          <Icon name="archive" /><span>Archive</span>
        </button>
      </nav>

      <div className="sidebar-divider" />
      <div className="labels-heading">
        <span>YOUR LABELS</span>
        <button
          type="button"
          className="icon-button add-label-button"
          aria-label="Create label"
          title="Create label"
          onClick={() => setAddingLabel((open) => !open)}
        >
          <Icon name="plus" size={17} />
        </button>
      </div>
      {addingLabel && (
        <form className="label-form" onSubmit={submitLabel}>
          <Icon name="label" size={17} />
          <input
            autoFocus
            aria-label="New label name"
            placeholder="Label name"
            value={labelName}
            onChange={(event) => setLabelName(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Escape') setAddingLabel(false) }}
          />
          <button type="submit" aria-label="Save label"><Icon name="check" size={16} /></button>
        </form>
      )}
      <nav className="label-list" aria-label="Note labels">
        {labels.map((label) => (
          <button
            type="button"
            key={label}
            className={`nav-item label-nav-item ${activeView.type === 'label' && activeView.value === label ? 'active' : ''}`}
            onClick={() => onChangeView({ type: 'label', value: label })}
          >
            <Icon name="label" size={18} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-tip">
        <span className="tip-icon"><Icon name="sparkle" size={16} /></span>
        <p><strong>A small reminder</strong><br />You’re doing better than you think.</p>
      </div>
      <div className="sidebar-bottom">
        <span className="profile-dot">D</span>
        <div><strong>Darshan Kamble</strong><span>Personal space</span></div>
        <Icon name="more" size={18} />
      </div>
    </aside>
  )
}

export default Sidebar
