import style from "./MainContainer.module.css";

const MainContainer = ({ children }) => {
  return (
    <>
      <div className={style.container}>{children}</div>
    </>
  );
};

export default MainContainer;
