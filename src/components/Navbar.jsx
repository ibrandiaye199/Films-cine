import { Link, NavLink } from 'react-router-dom'

function Navbar({ nombreFavoris = 0 }) {
  const lien = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '')

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">CINÉ+</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Afficher le menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto gap-lg-2">
            <li className="nav-item">
              <NavLink className={lien} to="/" end>Accueil</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={lien} to="/films">Films</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={lien} to="/ajouter">Ajouter un film</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={lien} to="/favoris">
                Favoris{' '}
                <span className="badge rounded-pill text-bg-warning">
                  {nombreFavoris}
                </span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
