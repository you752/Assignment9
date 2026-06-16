import { Router } from "express";
import {
  createSingleNote,
  updateSingleNote,
  replaceNote,
  updateAllNotes,
  deleteSingleNote,
  paginateSortNotes,
  getNoteById,
  getNoteByContent,
  getNotesWithUser,
  aggregateNotes,
  deleteAllNotes,
} from "./note.service.js";

import { auth } from "../../common/middleware/auth.js";

const router = Router();

router.use(auth);

// question 1

router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await createSingleNote(
      title,
      content,
      req.user.userId
    );

    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 2

router.patch("/:noteId", async (req, res) => {
  try {
    const note = await updateSingleNote(
      req.params.noteId,
      req.user.userId,
      req.body
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 3

router.put("/replace/:noteId", async (req, res) => {
  try {
    const note = await replaceNote(
      req.params.noteId,
      req.user.userId,
      req.body
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 4

router.patch("/all", async (req, res) => {
  try {
    const { title } = req.body;

    const note = await updateAllNotes(
      req.user.userId,
      title
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 5

router.delete("/:noteId", async (req, res) => {
  try {
    const note = await deleteSingleNote(
      req.params.noteId,
      req.user.userId
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 6

router.get("/paginate-sort", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const note = await paginateSortNotes(
      req.user.userId,
      page,
      limit
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 7

router.get("/note/:noteId", async (req, res) => {
  try {
    const note = await getNoteById(
      req.params.noteId,
      req.user.userId
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 8

router.get("/note-by-content", async (req, res) => {
  try {
    const note = await getNoteByContent(
      req.query.content,
      req.user.userId
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 9

router.get("/note-with-user", async (req, res) => {
  try {
    const note = await getNotesWithUser(
      req.user.userId
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 10

router.get("/aggregate", async (req, res) => {
  try {
    const note = await aggregateNotes(
      req.user.userId,
      req.query.title
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 11

router.delete("/all", async (req, res) => {
  try {
    const note = await deleteAllNotes(
      req.user.userId
    );

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

export default router;