import React from "react";
import sidelogo from "../assets/menu button.svg";
import profile from "../assets/profile image.svg";
import { StrictMode, useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Header({ hide, setHide }) {
  const navigate = useNavigate();
  const location = useLocation();
  const pathSegments = location.pathname.split("/");
  const [loading, setLoading] = useState(false);

  function logout() {
    setLoading(true);
    localStorage.removeItem("token");
    setTimeout(() => {
      navigate("/login");
      setLoading(false);
    }, 1000);
  }

  return (
    <>
      <header className="shadow-sm text-[#3b3d4c] flex-1">
        <div className="head bg-[#EFF1F7] flex justify-between shadow-xl px-10 py-3 ">
          <div className="sidebut items-center flex justify-center items-center gap-4">
            <img
              src={sidelogo}
              alt=""
              className="w-10 cursor-pointer"
              onClick={() => {
                {
                  hide ? setHide(false) : setHide(true);
                }
              }}
            />
            <p className="text-xl text font-semibold">
              {location.pathname == "/" ? "Overview" : pathSegments[1]}
            </p>
          </div>
          <div className="profile flex justify-center items-center  gap-4">
            <div className="pro flex justify-center items-center gap-1">
              <img src={profile} alt="" srcset="" className="w-12" />
              <p className=" font-semibold">{loading ? "" : "John"}</p>
            </div>
            <button
              className="py-2 px-6 rounded-xl bg-[#16BBE5] font-semibold cursor-pointer"
              onClick={logout}
            >
              {loading ? "logout..." : "logout"}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
