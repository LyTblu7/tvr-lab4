import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <h1>Планувальник подій</h1>
      <nav className="nav">
        <NavLink to="/" end>
          Список подій
        </NavLink>
        <NavLink to="/events/new">
          + Додати подію
        </NavLink>
      </nav>
    </header>
  );
}
