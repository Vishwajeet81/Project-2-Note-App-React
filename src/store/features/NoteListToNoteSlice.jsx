import { createSlice } from "@reduxjs/toolkit";

const noteListToNoteValue = {
  title: "No Title",
  noteData: "Select any note",
};

const NoteListToNoteSlice = createSlice({
  name: "NoteListToNoteSlice",
  initialState: {
    noteListToNote: noteListToNoteValue,
  },
  reducers: {
    noteListToNoteToggle(state, action) {
      state.noteListToNote.title = action.payload.dataItem.title;
      state.noteListToNote.noteData = action.payload.dataItem.noteData;
    },
  },
});

export const { noteListToNoteToggle } = NoteListToNoteSlice.actions;
export default NoteListToNoteSlice.reducer;
