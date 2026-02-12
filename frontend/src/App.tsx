import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Activity from "./pages/Activity";
import Risk from "./pages/Risk";
import Score from "./pages/Score";
import Settings from "./pages/Settings";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import "./styles/main.css";

function Layout({ children }: any) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Topbar />
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <Layout><Dashboard /></Layout>
        }/>

        <Route path="/profile" element={
          <Layout><Profile /></Layout>
        }/>

        <Route path="/activity" element={
          <Layout><Activity /></Layout>
        }/>

        <Route path="/risk" element={
          <Layout><Risk /></Layout>
        }/>

        <Route path="/score" element={
          <Layout><Score /></Layout>
        }/>

        <Route path="/settings" element={
          <Layout><Settings /></Layout>
        }/>

      </Routes>
    </BrowserRouter>
  );
}
