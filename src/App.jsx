import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import Films from './pages/Films.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'
import filmsInitiaux from './data/films.js'

function App() {
  const [films, setFilms] = useState(
    filmsInitiaux.map((film) => ({ ...film, favori: false })),
  )

  const ajouterFilm = (film) => {
    setFilms((precedents) => {
      const nouvelId = precedents.length
        ? Math.max(...precedents.map((f) => f.id)) + 1
        : 1
      return [...precedents, { ...film, id: nouvelId, favori: false }]
    })
  }

  const supprimerFilm = (id) => {
    setFilms((precedents) => {
      const index = precedents.findIndex((film) => film.id === id)
      if (index === -1) return precedents
      return [...precedents.slice(0, index), ...precedents.slice(index + 1)]
    })
  }

  const basculerFavori = (id) => {
    setFilms((precedents) =>
      precedents.map((film) =>
        film.id === id ? { ...film, favori: !film.favori } : film,
      ),
    )
  }

  const filmsFavoris = films.filter((film) => film.favori)

  return (
    <>
      <Navbar nombreFavoris={filmsFavoris.length} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                onSupprimer={supprimerFilm}
                onBasculerFavori={basculerFavori}
              />
            }
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={filmsFavoris}
                onSupprimer={supprimerFilm}
                onBasculerFavori={basculerFavori}
              />
            }
          />
        </Routes>
      </main>
    </>
  )
}

export default App
