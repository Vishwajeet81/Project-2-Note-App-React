import SearchNotes from "./SearchNotes";
import AddNotes from "./AddNotes";
import style from "./Sidebar.module.css";
import { useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  return (
    <>
      <div className={style.sidebar}>
        <div className={style.navContainer}>
          {location.pathname === "/" && <SearchNotes />}
          <AddNotes></AddNotes>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
