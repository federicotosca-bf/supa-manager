import { Route, Routes } from "react-router-dom";
import Create from "./Pages/Create"
import Home from "./Pages/Home"
import Actions from "./Components/Actions"

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/actions" element={<Actions />} />
    </Routes>
  );
};

export default Router;
