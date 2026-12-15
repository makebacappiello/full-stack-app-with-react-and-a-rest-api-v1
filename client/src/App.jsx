//needed for importing all my routes tools for pag set=up
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Courses from "./components/Courses";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
      </Routes>
    </>
  );
};

export default App;
