// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from './component/Layout';
import Tabs from './component/Tabs';
import Leave from './component/Leave';
import Support from './component/Support'; // ✅ import your support form
import ProfilePage from "./component/ProfilePage";
import SmsApiTable from './component/SmsApiTable';
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="task" element={<Tabs />} />
        <Route path="leave" element={<Leave />} />
        <Route path="support" element={<Support />} /> {/* ✅ New Route */}
        <Route path="profile" element={<ProfilePage />}/>
        <Route path="apihis" element={<SmsApiTable/>}/>
      </Route>
    </Routes>
  );
}

export default App;
