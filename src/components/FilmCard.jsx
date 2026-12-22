function IconeCoeur({ plein }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      {plein ? (
        <path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z" />
      ) : (
        <path d="M8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748zm0 11.535C-5.234 5.937 4.364-1.917 8 1.957c3.636-3.874 13.234 4.02 0 12.326z" />
      )}
    </svg>
  )
}

function IconeCorbeille() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
      <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z" />
    </svg>
  )
}

function FilmCard({ film, onBasculerFavori, onSupprimer }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <img
          src={film.image}
          className="card-img-top"
          alt={`Affiche du film ${film.titre}`}
          style={{ height: '400px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start gap-2">
            <h5 className="card-title mb-1">{film.titre}</h5>
            <span className="badge text-bg-warning">{film.note}/10</span>
          </div>
          <p className="card-text text-secondary mb-2">
            {film.realisateur} · {film.annee}
          </p>
          <span className="badge text-bg-secondary align-self-start mb-3">
            {film.genre}
          </span>
          <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
            <button
              type="button"
              className={
                'btn btn-sm d-inline-flex align-items-center gap-1 btn-favori' +
                (film.favori ? ' btn-favori-actif' : '')
              }
              onClick={() => onBasculerFavori(film.id)}
              aria-pressed={film.favori}
              title={
                film.favori ? 'Retirer des favoris' : 'Ajouter aux favoris'
              }
            >
              <IconeCoeur plein={film.favori} />
              Favori
            </button>
            <button
              type="button"
              className="btn btn-sm d-inline-flex align-items-center gap-1 btn-supprimer"
              onClick={() => onSupprimer(film.id)}
              title="Supprimer le film"
            >
              <IconeCorbeille />
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilmCard
