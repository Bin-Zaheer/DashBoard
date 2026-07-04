import React, { useEffect } from "react";
import event from "../assets/event.svg";
import icon from "../assets/Cell.svg";
import note from "../assets/Group 5.svg";
import { Link, useNavigate } from "react-router-dom";

function Events() {


  const navigate = useNavigate();
    useEffect(()=>{
    
      let roll = localStorage.getItem('token') 
      if (!roll) {
        navigate('/login')
      }
    })


  return (
    <>
      <div className="overmain flex flex-col justify-center items-center">
        <div className="py-3 px-6 w-[80%] font-sans shadow mt-10 rounded-xl py-10">
          <div className="search flex justify-between items-center">
            <h3 className="text-[#1a2b4c] text-lg font-bold mb-3 pl-1">
              Events
            </h3>
          </div>
          <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-start gap-5">
              <p className="font-semibold text-xl">Full Stack Workshop</p>
              <img src={event} alt="" srcset="" className="w-140" />
              <p className="font-semibold text-lg">
                Register Here:{" "}
                <Link to={"https://codiea.io/"} className="text-blue-500">
                  https://codiea.io/
                </Link>
              </p>
            </div>
          </div>

          <div className="note flex justify-between items-center mt-5">
            <div className="arr">
              <img src={note} alt="" srcset="" className="w-40" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Events;
