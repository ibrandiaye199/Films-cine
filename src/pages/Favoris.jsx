//Favoris.jsx
import FilmList from "../components/FilmList.jsx";

function Favoris({ films, onSupprimer, onBasculerFavori }) {
  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Mes films favoris</h2>
        <span className="text-secondary">{films.length} film(s) favori(s)</span>
      </div>

      <FilmList
        films={films}
        onBasculerFavori={onBasculerFavori}
        onSupprimer={onSupprimer}
        messageVide="Aucun film favori pour le moment. Cliquez sur « Ajouter aux favoris » depuis la liste des films."
      />
    </div>
  );
}
export default Favoris;
