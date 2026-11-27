import { Archive, BookOpen, FilePenLine } from 'lucide-react'

const links = [
  { id: 'practice', name: 'Practice', Icon: FilePenLine },
  { id: 'attempts', name: 'Attempts', Icon: Archive },
  { id: 'guide', name: 'Writing guide', Icon: BookOpen },
]

export default function StudioHeader({ page }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="#/practice">
          <img src={`${import.meta.env.BASE_URL}studio-mark.svg`} width="38" height="38" alt="" />
          <span>Writing Studio<small>IELTS Academic</small></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map(({ id, name, Icon }) => (
            <a className="button" aria-current={page === id ? 'page' : undefined} href={`#/${id}`} key={id}>
              <Icon size={16} aria-hidden="true" />{name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
