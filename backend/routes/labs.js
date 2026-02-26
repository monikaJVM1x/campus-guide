const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../config/upload");

// GET all labs
router.get("/", (req, res) => {
  db.query("SELECT * FROM labs", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ADD lab
router.post("/", upload.single("image"), (req, res) => {
  const { name, department, description } = req.body;
  const image = req.file ? req.file.filename : null;

  db.query(
    "INSERT INTO labs (name, department, description, image) VALUES (?,?,?,?)",
    [name, department, description, image],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Lab added ✅" });
    }
  );
});

// UPDATE lab
router.put("/:id", upload.single("image"), (req, res) => {
  const { name, department, description } = req.body;
  const image = req.file ? req.file.filename : null;

  db.query(
    "UPDATE labs SET name=?, department=?, description=?, image=? WHERE id=?",
    [name, department, description, image, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Lab updated ✅" });
    }
  );
});

// DELETE lab
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM labs WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Lab deleted ✅" });
  });
});

module.exports = router;
