import React, { useEffect, useState } from "react";
import CardPlat from "./CardPlat";
import PlatEditor from "./PlatEditor";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

const toList = (json) =>
  Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];

export default function PlatList() {
  const [plats, setPlats] = useState([]);
  const [allergenes, setAllergenes] = useState([]);
  const [regimes, setRegimes] = useState([]);
  const [editingPlat, setEditingPlat] = useState(null);

  const token = localStorage.getItem("auth_token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchPlats = async () => {
    const response = await fetch(`${API_URL}/plats`, { headers });
    const json = await response.json();
    console.log("PLATS[0]", JSON.stringify(toList(json)[0]));
    setPlats(toList(json));
  };

  const fetchAllergenes = async () => {
    const response = await fetch(`${API_URL}/allergenes`, { headers });
    const json = await response.json();
    console.log("ALLERGENES[0]", JSON.stringify(toList(json)[0]));
    setAllergenes(toList(json));
  };

  const fetchRegimes = async () => {
    const response = await fetch(`${API_URL}/regimes`, { headers });
    const json = await response.json();
    console.log("REGIMES[0]", JSON.stringify(toList(json)[0]));
    setRegimes(toList(json));
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/plats/${id}`, { method: "DELETE", headers });
    fetchPlats();
  };

  const handleUpdate = async (form) => {
    const response = await fetch(`${API_URL}/plats/${editingPlat.id}`, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    console.log("PUT plat", response.status, await response.json());

    setEditingPlat(null);
    fetchPlats();
  };

  useEffect(() => {
    fetchPlats();
    fetchAllergenes();
    fetchRegimes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Liste des plats</h2>

      {editingPlat && (
        <PlatEditor
          initialData={editingPlat}
          allergenes={allergenes}
          regimes={regimes}
          onSubmit={handleUpdate}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {plats.map((plat) => (
          <CardPlat
            key={plat.id}
            plat={plat}
            onEdit={setEditingPlat}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
