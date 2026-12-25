import { useState } from 'react'
import { Link } from 'react-router'
import { Nautilus } from '../components/ocean/Nautilus'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { batches, event, faculty, notices, performances, photos, schedule, students, type Item } from '../data/site'

const sections = [
  { to: '/archive', name: 'The Pearl Archive', text: 'Meet the people of the department.' },
  { to: '/deep', name: 'The Deep', text: 'Our department, faculty and batches.' },
  { to: '/vault', name: 'Treasure Vault', text: 'Photographs and shared memories.' },
  { to: '/current', name: 'The Current', text: 'The Freshers programme and notices.' },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <PageHeader title="A New Wave Begins" intro="The Department of Zoology welcomes its freshers. Come in, look around, and find your place in the water." />
          <p className="mt-5 text-shell">{[event.date, event.venue].filter(Boolean).join(' · ') || 'Date and venue to be announced'}</p>
        </div>
        <Nautilus />
      </section>
      <ul className="index">
        {sections.map((s) => (
          <li key={s.to}>
            <Link to={s.to}>
              <h2 className="text-2xl sm:text-3xl">{s.name}</h2>
              <p className="text-pearl/70">{s.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Archive() {
  const [query, setQuery] = useState('')
  const [batch, setBatch] = useState('')
  const q = query.trim().toLowerCase()
  const shown = students
    .map((s, i) => ({ ...s, no: `SE-${String(i + 1).padStart(3, '0')}` }))
    .filter((s) => (!batch || s.batch === batch) && `${s.name} ${s.roll ?? ''} ${s.no}`.toLowerCase().includes(q))

  return (
    <>
      <PageHeader title="The Pearl Archive" intro="A specimen catalogue of the people in our department." />
      {students.length === 0 ? (
        <EmptyState motif="pearl" title="No entries catalogued yet" message="Names will appear here once they are added with permission." />
      ) : (
        <>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input type="search" aria-label="Search students" placeholder="Search name or number" value={query} onChange={(e) => setQuery(e.target.value)} className="field sm:flex-1" />
            <select aria-label="Filter by batch" value={batch} onChange={(e) => setBatch(e.target.value)} className="field">
              <option value="">All batches</option>
              {[...new Set(students.map((s) => s.batch))].map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <p role="status" className="mt-4 text-sm text-pearl/70">{shown.length} of {students.length} entries</p>
          <ul className="register">
            {shown.map((s) => (
              <li key={s.no}>
                <span className="text-sm tabular-nums text-shell">{s.no}</span>
                {s.photo ? <img src={s.photo} alt="" loading="lazy" className="portrait" /> : <span className="portrait font-display">{s.name.charAt(0)}</span>}
                <div>
                  <h2 className="text-xl">{s.name}</h2>
                  <p className="text-sm text-pearl/70">{[s.batch, s.roll && `Roll ${s.roll}`].filter(Boolean).join(' · ')}</p>
                </div>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="mt-6">No entry matches that search.</p>}
        </>
      )}
    </>
  )
}

export function Deep() {
  return (
    <>
      <PageHeader title="The Deep" intro="Zoology is the study of animal life: how animals are built, how they live, and how they are related." />
      <h2 className="heading">Faculty</h2>
      {faculty.length === 0 ? <EmptyState motif="coral" title="Faculty details to come" message="Names and designations will be added once confirmed." /> : (
        <ul className="register">
          {faculty.map((f) => (
            <li key={f.name}>
              {f.photo ? <img src={f.photo} alt="" loading="lazy" className="portrait" /> : <span className="portrait font-display">{f.name.charAt(0)}</span>}
              <div><h3 className="text-xl">{f.name}</h3><p className="text-pearl/70">{f.role}</p></div>
            </li>
          ))}
        </ul>
      )}
      <h2 className="heading">Batches</h2>
      {batches.length === 0 ? <p className="text-pearl/70">Batch information will be added soon.</p> : (
        <ul className="register">{batches.map((b) => <li key={b.name}><div><h3 className="text-xl">{b.name}</h3><p>{b.note}</p></div></li>)}</ul>
      )}
    </>
  )
}

export function Vault() {
  return (
    <>
      <PageHeader title="Treasure Vault" intro="Freshers moments, group photographs and department memories." />
      {photos.length === 0 ? <EmptyState motif="shell" title="No photographs yet" message="Memories will surface here after the first photographs are added." /> : (
        <div className="gallery">
          {photos.map((p) => (
            <figure key={p.src}>
              <a href={p.src} target="_blank" rel="noreferrer"><img src={p.src} alt={p.alt} loading="lazy" /></a>
              {p.caption && <figcaption className="mt-1 text-sm text-pearl/70">{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </>
  )
}

const Timeline = ({ items }: { items: Item[] }) => (
  <ol className="timeline">
    {items.map((item) => (
      <li key={`${item.time}-${item.title}`}>
        <p className="text-sm text-biolume">{item.time}</p>
        <h3 className="text-xl">{item.title}</h3>
        {item.detail && <p className="text-pearl/70">{item.detail}</p>}
      </li>
    ))}
  </ol>
)

export function Current() {
  return (
    <>
      <PageHeader title="The Current" intro="The Freshers schedule, performances and notices." />
      <h2 className="heading">Notices</h2>
      {notices.length ? <ul className="register">{notices.map((n) => <li key={n}>{n}</li>)}</ul> : <p className="text-pearl/70">No notices yet.</p>}
      <h2 className="heading">Schedule</h2>
      {schedule.length ? <Timeline items={schedule} /> : <EmptyState motif="jellyfish" title="Programme to be announced" message="Check back closer to the Freshers event." />}
      <h2 className="heading">Performances</h2>
      {performances.length ? <Timeline items={performances} /> : <p className="text-pearl/70">The lineup will be shared once it is confirmed.</p>}
    </>
  )
}

export function NotFound() {
  return (
    <>
      <PageHeader title="Uncharted water" intro="There is no page at this address." />
      <EmptyState motif="shell" title="Nothing here" message="The current may have carried it away." />
      <p className="mt-8"><Link to="/" className="underline underline-offset-4">Return to the surface</Link></p>
    </>
  )
}
