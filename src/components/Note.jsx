import { useSelector } from "react-redux";
import style from "./Note.module.css";

const Note = () => {
  let noteSelectedListData = useSelector((state) => {
    return state.NoteListToNoteSlice.noteListToNote;
  });
  return (
    <>
      <div className={style.note} style={{ whiteSpace: "pre-line" }}>
        <h2 className={style.title}>{noteSelectedListData.title}</h2>
        <p className={style.note_data}>{noteSelectedListData.noteData}</p>
      </div>
    </>
  );
};

export default Note;
