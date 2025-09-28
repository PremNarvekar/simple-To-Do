// src/routes/Mainroute.jsx
import { Routes, Route } from "react-router-dom";
import Create from "../components/Create";
import Read from "../components/Read";
import Complete from "../components/Completeed";
import Deleted from "../components/Deleteed";

const Mainroute = ({ todos, settodos }) => {
  return (
    <Routes>
      {/* Main page with todos */}
      <Route
        path="/"
        element={
          <>
            <Create todos={todos} settodos={settodos} />
            <Read todos={todos} settodos={settodos} />
          </>
        }
      />

      {/* Completed Tasks page */}
      <Route
        path="/completed"
        element={<Complete todos={todos} />}
      />

      {/* Deleted Tasks page */}
      <Route
        path="/deleted"
        element={<Deleted todos={todos} />}
      />
    </Routes>
  );
};

export default Mainroute;
