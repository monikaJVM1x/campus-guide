import { useEffect, useState } from "react";

function Labs({ user = {} }) {
  const [labs, setLabs] = useState([]);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const [editId, setEditId] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const loadLabs = () => {
    fetch("http://127.0.0.1:3001/labs")
      .then(res => res.json())
      .then(data => setLabs(data));
  };

  useEffect(() => {
    loadLabs();
  }, []);

  const saveLab = () => {
    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `http://127.0.0.1:3001/labs/${editId}`
      : "http://127.0.0.1:3001/labs";

    const formData = new FormData();
    formData.append("name", name);
    formData.append("department", department);
    formData.append("description", description);
    if (image) formData.append("image", image);

    fetch(url, { method, body: formData }).then(() => {
      setName("");
      setDepartment("");
      setDescription("");
      setImage(null);
      setEditId(null);
      loadLabs();
    });
  };

  const deleteLab = (id) => {
    fetch(`http://127.0.0.1:3001/labs/${id}`, {
      method: "DELETE"
    }).then(loadLabs);
  };

  const editLab = (l) => {
    setName(l.name);
    setDepartment(l.department);
    setDescription(l.description);
    setEditId(l.id);
  };

  return (
    <div className="container mt-4">
      <h3>🧪 Labs</h3>

      {/* ADMIN FORM */}
      {user?.role === "admin" && (
        <div className="card p-3 mb-4">
          <input
            className="form-control mb-2"
            placeholder="Lab Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <input
            className="form-control mb-2"
            placeholder="Department"
            value={department}
            onChange={e => setDepartment(e.target.value)}
          />

          <input
            className="form-control mb-2"
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <input
            type="file"
            className="form-control mb-2"
            onChange={e => setImage(e.target.files[0])}
          />

          <button className="btn btn-primary" onClick={saveLab}>
            {editId ? "Update" : "Add"}
          </button>
        </div>
      )}

      {/* LAB CARDS */}
      <div className="row">
        {labs.map(l => (
          <div key={l.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">

              {l.image && (
                <img
                  src={`http://127.0.0.1:3001/uploads/${l.image}`}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover", cursor: "pointer" }}
                  onClick={() =>
                    setSelectedImage(`http://127.0.0.1:3001/uploads/${l.image}`)
                  }
                />
              )}

              <div className="card-body">
                <h5>{l.name}</h5>
                <p className="text-muted">{l.department}</p>
                <p>{l.description}</p>

                {user?.role === "admin" && (
                  <>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editLab(l)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteLab(l.id)}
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
    </div>
  );
}

export default Labs;
