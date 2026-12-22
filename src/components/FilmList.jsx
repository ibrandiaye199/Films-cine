import FilmCard from './FilmCard.jsx'

function FilmList({
  films,
  onBasculerFavori,
  onSupprimer,
  messageVide = 'Aucun film à afficher.',
}) {
  if (films.length === 0) {
    return <div className="alert alert-info">{messageVide}</div>
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
      {films.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          onBasculerFavori={onBasculerFavori}
          onSupprimer={onSupprimer}
        />
      ))}
    </div>
  )
}

export default FilmList
