import React from "react";
import { Routes, Route} from 'react-router-dom';
import Records from "./components/records.js";
import Create from "./components/create.js";
import Edit from "./components/edit.js";
import Session_Set from "./components/session_set.js";
import Session_Get from "./components/session_get.js";
import Session_Delete from "./components/session_delete.js";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Records />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/session_set" element={<Session_Set />} />
        <Route path="/session_get" element={<Session_Get />} />
        <Route path="/session_delete" element={<Session_Delete />} />
      </Routes>
    </div>
  );
};

export default App;