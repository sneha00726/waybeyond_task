const router = require("express").Router();
const task = require("../controllers/controllers");
const auth = require("../middleware/middleware");

router.get("/", auth, task.viewNotes);
router.post("/", auth, task.createNote);
router.put("/:id", auth, task.updateNote);

router.delete("/:id", auth, task.deleteNote);

module.exports = router;

