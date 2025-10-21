import { useRef } from "react";
import style from "./SearchNotes.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addNoteToSearchDataList,
  setSearchNoteInputLength,
} from "../store/features/SearchNoteList";
const SearchNotes = () => {
  const searchNoteValue = useRef();
  const dispatch = useDispatch();
  const noteDataList = useSelector((state) => state.NoteState.NoteDataList);
  function handleOnChange() {
    const searchNote = searchNoteValue.current.value;

    const searchMatchNote = noteDataList.filter((data) =>
      data.title.toLowerCase().includes(searchNote.toLowerCase())
    );
    dispatch(addNoteToSearchDataList({ searchDataItem: searchMatchNote }));
    dispatch(
      setSearchNoteInputLength({ searchInputDataLength: searchNote.length })
    );
  }

  return (
    <>
      <input
        type="text"
        placeholder="Search Notes"
        className={style.searchNotesBar}
        onChange={handleOnChange}
        ref={searchNoteValue}
      />
    </>
  );
};

export default SearchNotes;
