import { useRef } from "react";
import { useDispatch } from "react-redux";
import { insertNote } from "../store/features/NoteStateSlice";
import style from "./NewNotes.module.css";
import { useNavigate } from "react-router-dom";
import {
  setSearchNoteInputLength,
  addNoteToSearchDataList,
} from "../store/features/SearchNoteList";

const NewNotes = () => {
  const Navigate = useNavigate();
  const dispatch = useDispatch();
  const titleData = useRef("");
  const noteDataGaveByUser = useRef("");
  function handleSubmit(event) {
    event.preventDefault();
    dispatch(
      insertNote({
        title: titleData.current.value,
        noteData: noteDataGaveByUser.current.value,
      })
    );
    dispatch(addNoteToSearchDataList({ searchDataItem: [] }));
    dispatch(setSearchNoteInputLength({ searchInputDataLength: 0 }));
    Navigate("/");
  }
  return (
    <>
      <div className={style.container}>
        <form onSubmit={handleSubmit}>
          <div className={style.title}>
            <label htmlFor="noteTitle">Title :</label>
            <br />
            <input
              type="text"
              id="noteTitle"
              ref={titleData}
              placeholder="Enter your title"
            />
          </div>
          <div className={style.note}>
            <label htmlFor="noteContent">Note :</label>
            <br />
            <textarea
              ref={noteDataGaveByUser}
              name="content"
              id="noteContent"
              rows={14}
              cols={80}
              placeholder="Enter your note here : "
            ></textarea>
          </div>

          <div className={style.button}>
            <button type="Submit">Submit</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default NewNotes;
