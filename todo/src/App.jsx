import { useState } from "react";
import { BrowserRouter } from "react-router-dom";

import Nav from "./components/Nav";
import Mainroute from "./routes/Mainroute";

const App = () => {
  // State for active todos
  const [todos, settodos] = useState([]);

  return (
    <BrowserRouter>
      <div className="flex h-screen">
        <div className="w-60 bg-sky-200">
          <Nav />
        </div>
        <div className="flex-1 p-8 bg-gray-50 overflow-auto">
          <Mainroute todos={todos} settodos={settodos} />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
