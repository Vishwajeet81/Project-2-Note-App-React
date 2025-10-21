import { createSlice } from "@reduxjs/toolkit";
const noteDataList = [
  // {
  //   title: "Study Plan for Web Development",
  //   noteData:
  //     "1. Revise HTML & CSS\n2. Practice JavaScript daily\n3. Build a React project by end of month ",
  // },
  // {
  //   title: "React Learning Goals",
  //   noteData:
  //     "1. Understand components\n2. Learn props and state\n3. Practice useEffect & useState hooks",
  // },
  // {
  //   title: "Daily Coding Routine",
  //   noteData:
  //     "1. Solve 2 DSA questions\n2. Work on one feature of project\n3. Revise yesterday's code",
  // },
];

const NoteStateSlice = createSlice({
  name: "NoteState",
  initialState: {
    NoteDataList: noteDataList,
  },
  reducers: {
    deleteNote(state, action) {
      let { dataItem } = action.payload;
      state.NoteDataList = state.NoteDataList.filter(
        (element) => dataItem.title !== element.title
      );
    },
    insertNote(state, action) {
      state.NoteDataList = [action.payload, ...state.NoteDataList];
    },
  },
});

export const { insertNote, deleteNote } = NoteStateSlice.actions;
export default NoteStateSlice.reducer;
