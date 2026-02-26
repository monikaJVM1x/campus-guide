const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../config/upload");


//GET
router.get("/", (req, res) => {
  db.query("SELECT * FROM buildings", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

module.exports = router;

//POST
router.post("/", upload.single("image"), (req, res) => {
  const { name, location, description } = req.body;
  const image = req.file ? req.file.filename : null;

  const sql =
    "INSERT INTO buildings (name, location, description, image) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, location, description, image], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Building added with image ✅" });
  });
});


// DELETE building
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM buildings WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Building deleted ✅" });
  });
});

// UPDATE building
router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { name, location, description } = req.body;

  db.query(
    "UPDATE buildings SET name=?, location=?, description=? WHERE id=?",
    [name, location, description, id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Building updated ✅" });
    }
  );
});




