import { useEffect, useState } from "react";

function Events({ user = {} }) {
  const [events, setEvents] = useState([]);

  const [title, setTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const [editId, setEditId] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // ---------------- LOAD EVENTS ----------------
  const loadEvents = () => {
    fetch("http://127.0.0.1:3001/events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // ---------------- ADD / UPDATE EVENT ----------------
  const saveEvent = () => {
    const method = editId ? "PUT" : "POST";

    const url = editId
      ? `http://127.0.0.1:3001/events/${editId}`
      : "http://127.0.0.1:3001/events";

    const formData = new FormData();
    formData.append("title", title);
    formData.append("event_date", eventDate);
    formData.append("description", description);

    if (image) {
      formData.append("image", image);
    }

    fetch(url, {
      method,
      body: formData
    })
      .then(res => res.json())
      .then(() => {
        setTitle("");
        setEventDate("");
        setDescription("");
        setImage(null);
        setEditId(null);
        loadEvents();
      })
      .catch(err => console.log(err));
  };

  // ---------------- DELETE ----------------
  const deleteEvent = (id) => {
    fetch(`http://127.0.0.1:3001/events/${id}`, {
      method: "DELETE"
    }).then(() => loadEvents());
  };

  // ---------------- EDIT ----------------
  const editEvent = (e) => {
    setTitle(e.title);
    setEventDate(e.event_date);
    setDescription(e.description);
    setEditId(e.id);
  };

  // ---------------- UI ----------------
  return (
    <div className="container mt-4">
      <h3 className="mb-3">📅 Events</h3>

      {/* ================= ADMIN FORM ================= */}
      {user?.role === "admin" && (
        <div className="card p-3 mb-4 shadow-sm">
          <div className="row g-2">

            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Event Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                type="date"
                className="form-control"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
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
                onClick={saveEvent}
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= EVENT CARDS ================= */}
      <div className="row">
        {events.map((e) => (
          <div key={e.id} className="col-md-4 mb-4">

            <div className="card shadow-sm h-100">

              {/* IMAGE */}
              {e.image && (
                <img
                  src={`http://127.0.0.1:3001/uploads/${e.image}`}
                  alt="event"
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    cursor: "pointer"
                  }}
                  onClick={() =>
                    setSelectedImage(
                      `http://127.0.0.1:3001/uploads/${e.image}`
                    )
                  }
                />
              )}

              {/* DETAILS */}
              <div className="card-body">
                <h5>{e.title}</h5>
                <p className="text-muted">📅 {e.event_date}</p>
                <p>{e.description}</p>

                {/* ADMIN ONLY BUTTONS */}
                {user?.role === "admin" && (
                  <>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editEvent(e)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteEvent(e.id)}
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

      {/* ================= FULLSCREEN IMAGE VIEW ================= */}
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

export default Events;
