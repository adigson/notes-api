const Note = require('../models/Note');

const isOwner = (note, user) =>
  Boolean(note.owner) && note.owner.toString() === String(user.id);

const createNote = async (req, res, next) => {
  try {
    const note = await Note.create({
      title: req.body.title,
      content: req.body.content,
      category: req.body.category,
      tags: req.body.tags,
      owner: req.user.id,
    });

    return res.status(201).json({ success: true, note });
  } catch (error) {
    return next(error);
  }
};

const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ owner: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: notes.length, notes });
  } catch (error) {
    return next(error);
  }
};

const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user.id });
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    if (!isOwner(note, req.user)) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    return res.status(200).json({ success: true, note });
  } catch (error) {
    return next(error);
  }
};

const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user.id });
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    if (!isOwner(note, req.user)) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    if (req.body.title !== undefined) note.title = req.body.title;
    if (req.body.content !== undefined) note.content = req.body.content;
    if (req.body.category !== undefined) note.category = req.body.category;
    if (req.body.tags !== undefined) note.tags = req.body.tags;

    await note.save();
    return res.status(200).json({ success: true, note });
  } catch (error) {
    return next(error);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user.id });
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    if (!isOwner(note, req.user)) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    await Note.findOneAndDelete({ _id: req.params.id, owner: req.user.id });

    return res.status(200).json({
      success: true,
      message: 'Note deleted',
      note,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
};
