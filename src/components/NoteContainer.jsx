import NoteList from "./NoteList";
import Note from "./Note";
import EmptyPost from "./EmptyPost";
import style from "./NoteContainer.module.css";
import { useSelector } from "react-redux";

const NoteContainer = () => {
  const noteDataList = useSelector((state) => state.NoteState.NoteDataList);

  return (
    <>
      <div className={style.noteContainer}>
        {noteDataList.length === 0 && <EmptyPost />}
        {noteDataList.length !== 0 && <NoteList></NoteList>}
        {noteDataList.length !== 0 && <Note></Note>}
      </div>
    </>
  );
};

export default NoteContainer;
