import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { noteListToNoteToggle } from "../store/features/NoteListToNoteSlice";
import { deleteNote } from "../store/features/NoteStateSlice";
import style from "./NoteList.module.css";
import EmptyList from "./EmptyList";
import { deleteFromSearchNote } from "../store/features/SearchNoteList";

const NoteList = () => {
  let dispatch = useDispatch();

  const noteDataL = useSelector((state) => state.NoteState.NoteDataList);
  const searchDataL = useSelector(
    (state) => state.SearchNoteList.searchNoteData
  );
  const searhInputLength = useSelector(
    (state) => state.SearchNoteList.searchNoteInputLength
  );

  const noteDataList =
    searchDataL.length === 0 || searhInputLength === 0
      ? noteDataL
      : searchDataL;

  console.log("Length:", searhInputLength);
  if (searhInputLength >= 0) {
    dispatch(
      noteListToNoteToggle({
        dataItem: { title: "No Title", noteData: "Select any note" },
      })
    );
  }
  return (
    <>
      <div className={style.noteList}>
        {(searchDataL.length === 0 && searhInputLength > 0) === true && (
          <EmptyList />
        )}
        <ul className={style.listContainer}>
          {noteDataList.map((data) => {
            return (
              <li
                className={style.listItem}
                key={data.title}
                onClick={() => {
                  dispatch(noteListToNoteToggle({ dataItem: data }));
                }}
              >
                <button
                  className={style.delete_btn}
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(deleteFromSearchNote({ dataItem: data }));
                    dispatch(deleteNote({ dataItem: data }));
                    dispatch(
                      noteListToNoteToggle({
                        dataItem: {
                          title: "No Title",
                          noteData: "Select any note",
                        },
                      })
                    );
                  }}
                >
                  <MdDelete />
                </button>
                <p className={style.title}>{data.title}</p>
                <p className={style.description}>{data.noteData}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default NoteList;
