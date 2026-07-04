import React, { useEffect } from "react";
import SideBar from "../Components/SideBar";
import logo1 from "../assets/Group 1.svg";
import logo2 from "../assets/Group 2.svg";
import logo3 from "../assets/Group 3.svg";
import ProfileDetail from "../Components/ProfileDetail";
import { useNavigate } from "react-router-dom";

function Overview() {


  const navigate = useNavigate();
    useEffect(()=>{
      let roll = localStorage.getItem('token') 
      if (!roll) {
        navigate('/login')
      }
    },[])



  return (
    <>
      <div className="overmain flex flex-col justify-center items-center ">
        <div className="welcome w-[80%] mt-18 bg-white h-[200px] p-5 rounded-xl shadow ">
          <p>Welcome john</p>
          <div className="over flex justify-around items-center mt-4">
            <div className="cpa flex gap-9 w-[25%]">
              <div className="cap">
                <img src={logo1} alt="" srcset="" className="w-13" />
              </div>
              <div className="par">
                <p>CGPA</p>
                <p>8.5</p>
              </div>
            </div>
            <div className="attend cpa flex gap-9 w-[25%]">
              <div className="prof">
                <img src={logo2} alt="" srcset="" className="w-13" />
              </div>
              <div className="par">
                <p>Attendance</p>
                <p>85%</p>
              </div>
            </div>
            <div className="dues cpa flex gap-9 w-[25%]">
              <div className="euro">
                <img src={logo3} alt="" srcset="" className="w-13" />
              </div>
              <div className="par">
                <p>Dues</p>
                <p>12000</p>
              </div>
            </div>
          </div>
        </div>
        <ProfileDetail/>
      </div>
    </>
  );
}

export default Overview;
