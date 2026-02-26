const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../config/upload");

// ================= GET EVENTS =================
router.get("/", (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// ================= ADD EVENT =================
router.post("/", upload.single("image"), (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  const { title, event_date, description } = req.body;
  const image = req.file ? req.file.filename : null;

  const sql =
    "INSERT INTO events (title, event_date, description, image) VALUES (?,?,?,?)";

  db.query(sql, [title, event_date, description, image], (err) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Event added successfully ✅" });
  });
});

// ================= UPDATE EVENT =================
router.put("/:id", upload.single("image"), (req, res) => {
  const { title, event_date, description } = req.body;
  const image = req.file ? req.file.filename : null;

  const sql =
    "UPDATE events SET title=?, event_date=?, description=?, image=? WHERE id=?";

  db.query(
    sql,
    [title, event_date, description, image, req.params.id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({ message: "Event updated ✅" });
    }
  );
});

// ================= DELETE EVENT =================
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM events WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Event deleted ✅" });
  });
});

module.exports = router;
