import { configureStore } from "@reduxjs/toolkit";
import NoteListToNoteSliceReducer from "./features/NoteListToNoteSlice";
import NoteStateSliceReducer from "./features/NoteStateSlice";
import SearchNoteListReducer from "./features/SearchNoteList";
const Store = configureStore({
  reducer: {
    NoteState: NoteStateSliceReducer,
    NoteListToNoteSlice: NoteListToNoteSliceReducer,
    SearchNoteList: SearchNoteListReducer,
  },
});

export default Store;
