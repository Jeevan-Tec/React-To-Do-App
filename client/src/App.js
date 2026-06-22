import Todo from "./Commponents/Todo";
import Todo_list from "./Commponents/Todo_list";
import Navbar from "./Navbar";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/todo" />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/Todo_list" element={<Todo_list />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
