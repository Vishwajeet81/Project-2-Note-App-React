import style from "./EmptyList.module.css";

const EmptyList = () => {
  return (
    <>
      <div className={style.container}>
        <p>Not found</p>
      </div>
    </>
  );
};

export default EmptyList;
