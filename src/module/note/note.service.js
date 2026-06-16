import Note from "../../database/model/note.model.js";
import mongoose from "mongoose";

// question 1

export const createSingleNote = async (title, content, userId) => {
  try {
    const newNote = await Note.create({ title, content, userId });
    return {
      message: "Note created successfully",
      note: newNote,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 2

export const updateSingleNote = async (noteId, userId, updateData) => {
  try {
    const note = await Note.findById(noteId);
    if (!note) {
      return { message: "Note not found" };
    }
    if (note.userId.toString() !== userId) {
      return { message: "You are not the owner" };
    }
    const updatedNote = await Note.findByIdAndUpdate(noteId, updateData, {
      new: true,
      runValidators: true,
    });
    return {
      message: "Note updated successfully",
      note: updatedNote,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 3

export const replaceNote = async (noteId, userId, noteData) => {
  try {
    const note = await Note.findById(noteId);
    if (!note) {
      return { message: "Note not found" };
    }

    if (note.userId.toString() !== userId) {
      return { message: "You are not the owner" };
    }
    const replacedNote = await Note.findOneAndReplace(
      { _id: noteId },
      {
        ...noteData,
        userId,
      },
      {
        returnDocument: "after",
      },
    );
    return {
      message: "Note replaced successfully",
      note: replacedNote,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 4

export const updateAllNotes = async (userId, title) => {
  try {
    const updateAll = await Note.updateMany(
      { userId },
      { title },
      {
        runValidators: true,
      },
    );

    return {
      message: "All notes updated successfully",
      updateAll,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 5
export const deleteSingleNote = async (noteId, userId) => {
  try {
    const note = await Note.findById(noteId);
    if (!note) {
      return { message: "Note not found" };
    }
    if (note.userId.toString() !== userId) {
      return { message: "You are not the owner" };
    }

    const deletedNote = await Note.findByIdAndDelete(noteId);

    return {
      message: "Note deleted successfully",
      note: deletedNote,
    };
  } catch (error) {
    return { message: error.message };
  }
};

// question 6

export const paginateSortNotes = async (userId, page, limit) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 3;

  const skip = (pageNumber - 1) * limitNumber;

  const notes = await Note.find({ userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNumber);

  return {
    message: "Notes retrieved successfully",
    notes,
  };
};

// question 7

export const getNoteById  = async (noteId, userId) => {
  try {
    const note = await Note.findById(noteId);
    if (!note) {
      return { message: "Note not found" };
    }
    if (note.userId.toString() !== userId) {
      return { message: "You are not the owner" };
    }
    return {
      message: "Note retrieved successfully",
      note,
    };
  }
  catch (error) {    return { message: error.message };
  } 
};

// question 8

export const getNoteByContent  = async ( keyword, userId) => {
  try {
    const notes = await Note.find({ content: { $regex: keyword, $options: "i" }, userId });
    return {
    
      message: "Notes retrieved successfully",
      notes,
    };
  } catch (error) {
    return { message: error.message };
  }
}

// question 9

export const getNotesWithUser = async (userId) => {
  try {
    const notes = await Note.find({ userId })
      .select('title userId createdAt')
      .populate('userId', 'email');
    return {
      message: "Notes retrieved successfully",
      notes,
    };
  } catch (err) {
    return { message: err.message };
  }
};

// question 10

export const aggregateNotes = async (
  userId,
  title
) => {
  try {
    const matchStage = {
      userId: new mongoose.Types.ObjectId(userId),
    };

    if (title) {
      matchStage.title = {
        $regex: title,
        $options: "i",
      };
    }

    const notes = await Note.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          title: 1,
          userId: 1,
          createdAt: 1,
          "user.name": 1,
          "user.email": 1,
        },
      },
    ]);

    return {
      message: "Notes retrieved successfully",
      notes,
    };
  } catch (error) {
    return {
      message: error.message,
    };
  }
};

// question 11

export const deleteAllNotes = async (userId) => {
  try {
    await Note.deleteMany({ userId });
    return { message: 'All notes deleted successfully' };
  } catch (err) {
    return { message: err.message };
  }
};
