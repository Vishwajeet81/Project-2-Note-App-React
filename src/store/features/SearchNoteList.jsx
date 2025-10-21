import { createSlice } from "@reduxjs/toolkit";

const SearchNoteDataList = [];

const createSearchNoteListSlice = createSlice({
  name: "SearchNoteList",
  initialState: {
    searchNoteData: SearchNoteDataList,
    searchNoteInputLength: 0,
  },
  reducers: {
    addNoteToSearchDataList(state, action) {
      state.searchNoteData = action.payload.searchDataItem;
    },
    setSearchNoteInputLength(state, action) {
      state.searchNoteInputLength = action.payload.searchInputDataLength;
    },
    deleteFromSearchNote(state,action){
      let { dataItem } = action.payload;
      state.searchNoteData = state.searchNoteData.filter(
        (element) => dataItem.title !== element.title
      );
    }
  },
});

export const { addNoteToSearchDataList, setSearchNoteInputLength ,deleteFromSearchNote} =
  createSearchNoteListSlice.actions;
export default createSearchNoteListSlice.reducer;
