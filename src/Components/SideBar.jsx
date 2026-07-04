import React, { useContext } from "react";
import side from "../assets/sidebar.svg";
import { Link, useLocation, useParams, useSearchParams } from "react-router";
import { ColorChange } from "../Context/ColorChange";

function SideBar() {
  let { change, setChange } = useContext(ColorChange);
  const location = useLocation();
  setChange(location.pathname);
  
  
  return (
    <>
      <div className={`sidebar gap-2.5 flex flex-col bg-white w-[300px] h-screen py-5 px-5 text-[#3b3d4c] font-semibold shadow-2xl transform transition-transform duration-500 ease-in-out`}>
        <img src={side} alt="" srcset="" className="w-35"/>
        <Link to={"/"}>
          <p className={`${change == "/" ? "focus" : ""} px-5 py-4 `}>
            Overview
          </p>
        </Link>
        <Link to={"/Assignment"}>
          <p className={`${change == "/Assignment" ? "focus" : ""} px-5 py-4 `}>
            Assignment
          </p>
        </Link>
        <Link to={"/Internalmarks"}>
          <p
            className={`${change == "/Internalmarks" ? "focus" : ""} px-5 py-4 `}
          >
            Internal Marks
          </p>
        </Link>
        <Link to={"/Semesterresult"}>
          <p
            className={`${change == "/Semesterresult" ? "focus" : ""} px-5 py-4 `}
          >
            Semester Result
          </p>
        </Link>
        <Link to={"/Downloadnotes"}>
          <p
            className={`${change == "/Downloadnotes" ? "focus" : ""} px-5 py-4 `}
          >
            Download Notes
          </p>
        </Link>
        <Link to={"/Paydues"}>
          <p className={`${change == "/Paydues" ? "focus" : ""} px-5 py-4 `}>
            Pay Dues
          </p>
        </Link>
        <Link to={"/Duesapproval"}>
          {" "}
          <p
            className={`${change == "/Duesapproval" ? "focus" : ""} px-5 py-4 `}
          >
            Dues & Approvals
          </p>
        </Link>
        <Link to={"/Timetable"}>
          {" "}
          <p className={`${change == "/Timetable" ? "focus" : ""} px-5 py-4 `}>
            Time Table
          </p>
        </Link>
        <Link to={"/Circular"}>
          <p className={`${change == "/Circular" ? "focus" : ""} px-5 py-4 `}>
            Circular
          </p>
        </Link>
        <Link to={"/Events"}>
          <p className={`${change == "/Events" ? "focus" : ""} px-5 py-4 `}>
            Events
          </p>
        </Link>
      </div>
    </>
  );
}

export default SideBar;
