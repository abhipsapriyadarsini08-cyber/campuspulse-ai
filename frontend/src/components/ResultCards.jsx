import { useState } from 'react'
import { CalendarDays, GraduationCap, FileText, ListChecks, Info } from 'lucide-react'

function Card({ icon: Icon, title, children }) {
  return (
    <div className="card">
      <h3>
        <Icon size={18} />
        {title}
      </h3>
      {children}
    </div>
  )
}

function Items({ items, empty }) {
  if (!items || items.length === 0) {
    return <p className="muted">{empty}</p>
  }
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

function ResultCards({ analysis }) {
  const [checked, setChecked] = useState({})
  const tasks = analysis.action_checklist || []
  const doneCount = Object.values(checked).filter(Boolean).length

  function toggle(index) {
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <div className="cards">
      <Card icon={Info} title="AI Summary">
        <p>{analysis.summary}</p>
        {analysis.who_should_act && (
          <p className="muted">
            <strong>Who should act:</strong> {analysis.who_should_act}
          </p>
        )}
      </Card>

      <Card icon={CalendarDays} title="Important Deadlines">
        {analysis.deadlines && analysis.deadlines.length > 0 ? (
          <ul>
            {analysis.deadlines.map((deadline, index) => (
              <li key={index}>
                <strong>{deadline.date}</strong>: {deadline.label}
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">No deadline is mentioned in the notice.</p>
        )}
      </Card>

      <Card icon={GraduationCap} title="Eligibility">
        <Items items={analysis.eligibility} empty="Not mentioned in the notice." />
      </Card>

      <Card icon={FileText} title="Required Documents">
        <Items items={analysis.required_documents} empty="Not mentioned in the notice." />
      </Card>

      <Card icon={ListChecks} title={`Action Checklist (${doneCount}/${tasks.length})`}>
        {tasks.length === 0 ? (
          <p className="muted">No actions needed.</p>
        ) : (
          <ul className="checklist">
            {tasks.map((task, index) => (
              <li key={index} className={checked[index] ? 'done' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={!!checked[index]}
                    onChange={() => toggle(index)}
                  />
                  <span>{task}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}

export default ResultCards