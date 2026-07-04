import { StrictMode, useContext, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import App from "./App.jsx";
import Header from "./Components/Header.jsx";
import SideBar from "./Components/SideBar.jsx";
import { ContextProvider } from "./Context/ContextProvider.jsx";
import { SidebarHide } from "./Context/SidebarHide.js";
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";

function RootApp() {
  const navigate = useNavigate();
  const location = useLocation();
  let { hide, setHide } = useContext(SidebarHide);

  return (
   
        <>
          <div className="flex w-[100vw] h-[100vh] ">
            <div
              className={`fixed ${hide ? "hidden" : ""}${location.pathname == "/login" || location.pathname == "/Register" ? "hidden" : ""}`}
            >
              <SideBar />
            </div>
            <div
              className={`w-[100vw] h-[100vh] ${!hide && location.pathname !== "/login" && location.pathname !== "/Register" ? "ml-75" : ""}`}
            >
              <div
                className={`${location.pathname == "/login" || location.pathname == "/Register" ? "hidden" : ""}`}
              >
                <Header hide={hide} setHide={setHide} />
              </div>

              <App />
            </div>
          </div>
        </>
     
  )
}

createRoot(document.getElementById("root")).render(
  <>
    <BrowserRouter>
      <ContextProvider>
        <RootApp />
      </ContextProvider>
    </BrowserRouter>
  </>,
);
