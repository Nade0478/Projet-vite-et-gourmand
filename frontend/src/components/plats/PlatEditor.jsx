import React, { useState, useEffect } from "react";

export default function PlatEditor({
  initialData = null,
  allergenes = [],
  onSubmit,
}) {
  const [form, setForm] = useState({
    titre_plat: "",
    description: "",
    allergenes_ids: [],
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        titre_plat: initialData.titre_plat ?? "",
        description: initialData.description ?? "",
        allergenes_ids: initialData.allergenes?.map((a) => a.id) || [],
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAllergeneChange = (e) => {
    const id = parseInt(e.target.value, 10);
    const updated = form.allergenes_ids.includes(id)
      ? form.allergenes_ids.filter((a) => a !== id)
      : [...form.allergenes_ids, id];
    setForm({ ...form, allergenes_ids: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <div className="mb-3">
        <label className="form-label">Nom du plat</label>
        <input
          type="text"
          name="titre_plat"
          className="form-control"
          value={form.titre_plat}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          name="description"
          className="form-control"
          rows="3"
          value={form.description}
          onChange={handleChange}
        ></textarea>
      </div>

      <div className="mb-3">
        <label className="form-label">Allergènes</label>
        <div className="row">
          {allergenes.map((a) => (
            <div key={a.id} className="col-6">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value={a.id}
                  checked={form.allergenes_ids.includes(a.id)}
                  onChange={handleAllergeneChange}
                  id={`allergene-${a.id}`}
                />
                <label
                  className="form-check-label"
                  htmlFor={`allergene-${a.id}`}
                >
                  {a.libelle}
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button type="submit" className="btn btn-success w-100 mt-3">
        {initialData ? "Mettre à jour" : "Créer le plat"}
      </button>
    </form>
  );
}
