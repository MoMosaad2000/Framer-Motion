import { NavLink } from 'react-router-dom'

export default function Nav() {
  const linkClass = ({ isActive }) =>
    `nav-link${isActive ? ' nav-link--active' : ''}`

  return (
    <nav className="nav">
      <div className="nav-brand"> Mosaad</div>
      <div className="nav-links">
        <NavLink to="/" className={linkClass} end>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/projects" className={linkClass}>Projects</NavLink>
        <NavLink to="/motion" className={linkClass}>Motion</NavLink>
      
      </div>
    </nav>
  )
}
