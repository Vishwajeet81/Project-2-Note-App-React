import style from "./EmptyPost.module.css";
const EmptyPost = () => {
  return (
    <>
      <div className={style.headerContainer}>
        <h2 className={style.emptyHeader}>There is no Note</h2>
      </div>
    </>
  );
};

export default EmptyPost;
