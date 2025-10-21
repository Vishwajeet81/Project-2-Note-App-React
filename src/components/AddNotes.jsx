import { IoIosBackspace } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";
import style from "./AddNotes.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  addNoteToSearchDataList,
  setSearchNoteInputLength,
} from "../store/features/SearchNoteList";
const AddNotes = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  function handlOnClick() {
    if (location.pathname === "/") {
      navigate("/addNote");
    } else if (location.pathname === "/addNote") {
      dispatch(addNoteToSearchDataList({ searchDataItem: [] }));
      dispatch(setSearchNoteInputLength({ searchInputDataLength: 0 }));
      navigate("/");
    }
  }
  return (
    <>
      <button className={style.noteBtn} onClick={handlOnClick}>
        {location.pathname === "/" ? (
          <IoMdAdd className={style.add_btn_svg}></IoMdAdd>
        ) : (
          <IoIosBackspace className={style.back_btn_svg}></IoIosBackspace>
        )}
      </button>
    </>
  );
};

export default AddNotes;
