import Layout from "./components/Layout";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import NoteContainer from "./components/NoteContainer";
import NewNotes from "./components/NewNotes";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<NoteContainer />}></Route>
          <Route path="/addNote" element={<NewNotes />}></Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
