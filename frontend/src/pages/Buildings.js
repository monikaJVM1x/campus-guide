import { useEffect, useState } from "react";

function Buildings({ user }) {
  const [buildings, setBuildings] = useState([]);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const [editId, setEditId] = useState(null);

  // fullscreen image
  const [selectedImage, setSelectedImage] = useState(null);

  // ---------------- LOAD BUILDINGS ----------------
  const loadBuildings = () => {
    fetch("http://127.0.0.1:3001/buildings")
      .then(res => res.json())
      .then(data => setBuildings(data));
  };

  useEffect(() => {
    loadBuildings();
  }, []);

  // ---------------- ADD / UPDATE ----------------
  const saveBuilding = () => {
    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `http://127.0.0.1:3001/buildings/${editId}`
      : "http://127.0.0.1:3001/buildings";

    const formData = new FormData();
    formData.append("name", name);
    formData.append("location", location);
    formData.append("description", description);
    if (image) formData.append("image", image);

    fetch(url, {
      method,
      body: formData
    }).then(() => {
      setName("");
      setLocation("");
      setDescription("");
      setImage(null);
      setEditId(null);
      loadBuildings();
    });
  };

  // ---------------- DELETE ----------------
  const deleteBuilding = (id) => {
    fetch(`http://127.0.0.1:3001/buildings/${id}`, {
      method: "DELETE"
    }).then(() => loadBuildings());
  };

  // ---------------- EDIT ----------------
  const editBuilding = (b) => {
    setName(b.name);
    setLocation(b.location);
    setDescription(b.description);
    setEditId(b.id);
  };

  // ---------------- UI ----------------
  return (
    <div className="container mt-4">
      <h3 className="mb-3">🏢 Buildings</h3>

      {/* ================= ADMIN ONLY FORM ================= */}
      {user?.role === "admin" && (
        <div className="card p-3 mb-4 shadow-sm">
          <div className="row g-2">

            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Building Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <input
                type="file"
                className="form-control"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>

            <div className="col-md-1">
              <button
                className="btn btn-primary w-100"
                onClick={saveBuilding}
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= BUILDING CARDS ================= */}
      <div className="row">
        {buildings.map((b) => (
          <div key={b.id} className="col-md-4 mb-4">

            <div className="card shadow-sm h-100">

              {/* IMAGE */}
              {b.image && (
                <img
                  src={`http://127.0.0.1:3001/uploads/${b.image}`}
                  alt="building"
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    cursor: "pointer"
                  }}
                  onClick={() =>
                    setSelectedImage(
                      `http://127.0.0.1:3001/uploads/${b.image}`
                    )
                  }
                />
              )}

              {/* DETAILS */}
              <div className="card-body">
                <h5 className="card-title">{b.name}</h5>
                <p className="text-muted">📍 {b.location}</p>
                <p>{b.description}</p>

                {/* ===== ADMIN ONLY BUTTONS ===== */}
                {user?.role === "admin" && (
                  <>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editBuilding(b)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteBuilding(b.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ================= FULLSCREEN IMAGE ================= */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.9)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999
          }}
        >
          <img
            src={selectedImage}
            alt="fullscreen"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "10px"
            }}
          />

          <button
            onClick={() => setSelectedImage(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "30px",
              fontSize: "30px",
              background: "transparent",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            ❌
          </button>
        </div>
      )}
    </div>
  );
}

export default Buildings;
