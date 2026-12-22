//Fichier AjouterFilm.jsx
import { useState } from "react";

const CHAMPS_VIDES = {
  titre: "",
  realisateur: "",
  annee: "",
  note: "",
  genre: "",
  image: "",
};

function AjouterFilm({ onAjouter }) {
  const [valeurs, setValeurs] = useState(CHAMPS_VIDES);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValeurs((precedentes) => ({ ...precedentes, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const titre = valeurs.titre.trim();

    onAjouter({
      titre,
      realisateur: valeurs.realisateur.trim(),
      annee: Number(valeurs.annee),
      note: Number(valeurs.note),
      genre: valeurs.genre,
      image:
        valeurs.image.trim() ||
        `https://placehold.co/300x400?text=${encodeURIComponent(titre)}`,
    });

    setValeurs(CHAMPS_VIDES);
    setMessage("Film ajouté avec succès !");
  };

  const handleReset = () => {
    setValeurs(CHAMPS_VIDES);
    setMessage("");
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>

        {message && (
          <div className="alert alert-success" role="alert">
            {message}
          </div>
        )}

        <form
          className="card card-body shadow-sm"
          onSubmit={handleSubmit}
          onReset={handleReset}
        >
          <div className="mb-3">
            <label className="form-label" htmlFor="titre">Titre *</label>
            <input
              id="titre"
              className="form-control"
              name="titre"
              value={valeurs.titre}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="realisateur">Réalisateur *</label>
            <input
              id="realisateur"
              className="form-control"
              name="realisateur"
              value={valeurs.realisateur}
              onChange={handleChange}
              required
            />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label" htmlFor="annee">Année *</label>
              <input
                id="annee"
                type="number"
                min="1888"
                max="2100"
                className="form-control"
                name="annee"
                value={valeurs.annee}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" htmlFor="note">Note sur 10 *</label>
              <input
                id="note"
                type="number"
                min="0"
                max="10"
                step="0.5"
                className="form-control"
                name="note"
                value={valeurs.note}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="genre">Genre *</label>
            <select
              id="genre"
              className="form-select"
              name="genre"
              value={valeurs.genre}
              onChange={handleChange}
              required
            >
              <option value="">Choisir un genre</option>
              <option>Action</option>
              <option>Comédie</option>
              <option>Drame</option>
              <option>Romance</option>
              <option>Science-fiction</option>
              <option>Thriller</option>
              <option>Animation</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="form-label" htmlFor="image">URL de l'affiche (facultatif)</label>
            <input
              id="image"
              type="url"
              className="form-control"
              name="image"
              placeholder="https://..."
              value={valeurs.image}
              onChange={handleChange}
            />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="reset">Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AjouterFilm;
