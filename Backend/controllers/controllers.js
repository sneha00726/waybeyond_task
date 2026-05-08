const Note = require("../models/task");

exports.viewNotes = (req, res) => {
  Note.find({ userId: req.user.id })
    .then((notes) => {
      res.json(notes);
    })
    .catch((err) => {
      res.status(500).json({ msg: err.message });
    });
};

exports.createNote = (req, res) => {
  Note.create({
    userId: req.user.id,
    title: req.body.title,
    content: req.body.content
  })
    .then((note) => {
      res.json(note);
    })
    .catch((err) => {
      res.status(500).json({ msg: err.message });
    });
};

exports.updateNote = (req, res) => {
  const { id } = req.params;

  Note.findOneAndUpdate(
    { _id: id, userId: req.user.id },
    {
      title: req.body.title,
      content: req.body.content
    },
    { new: true }
  )
    .then((note) => {
      if (!note) {
        return res.status(404).json({ msg: "Note not found" });
      }

      res.json(note);
    })
    .catch((err) => {
      res.status(500).json({ msg: err.message });
    });
};

exports.deleteNote = (req, res) => {
  const { id } = req.params;

  Note.findOneAndDelete({
    _id: id,
    userId: req.user.id
  })
    .then((note) => {
      if (!note) {
        return res.status(404).json({ msg: "Note not found" });
      }

      res.json({ msg: "Note deleted successfully" });
    })
    .catch((err) => {
      res.status(500).json({ msg: err.message });
    });
};