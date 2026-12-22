//Fichier Films.jsx
import { useState } from "react";
import FilmList from "../components/FilmList.jsx";

function Films({ films, onSupprimer, onBasculerFavori }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.trim().toLowerCase()),
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">
          {recherche.trim()
            ? `${filmsFiltres.length} résultat(s) sur ${films.length} film(s)`
            : `${films.length} film(s)`}
        </span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setRecherche("")}
        >
          Effacer
        </button>
      </div>

      <FilmList
        films={filmsFiltres}
        onBasculerFavori={onBasculerFavori}
        onSupprimer={onSupprimer}
        messageVide={
          films.length === 0
            ? "La collection est vide. Ajoutez un premier film !"
            : "Aucun film ne correspond à votre recherche."
        }
      />
    </div>
  );
}
export default Films;
