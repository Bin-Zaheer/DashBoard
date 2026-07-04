import React, { useState } from "react";
import logo from "../assets/logo.svg";
import { Link, Links, redirect, useNavigate } from "react-router-dom";

function Register() {
  const locuser = JSON.parse(localStorage.getItem("data")) || [];
  let users = []
  const [dis, setDis] = useState(false);
  const navigate = useNavigate();
  const [warn, setWarn] = useState();

  const [loading, setLoading] = useState(false);

  function handle(e) {
    setLoading(true)
    e.preventDefault();
    if (e.target.password.value == e.target.Cpassword.value) {
    console.log(e.target.password.value);

   
    let update = {
        password:e.target.password.value,
        Rollno:e.target.Roll.value,
        DOB:e.target.DOB.value
    }
    locuser.push(update)
    localStorage.setItem('data', JSON.stringify(locuser))
    localStorage.setItem('token',100*41/10)
     setTimeout(() => {
        setLoading(false);
        navigate("/");
      }, 1000);
    }else{
setLoading(false);
        alert("Your Password Is not Match");
    }
    
    
  }

  return (
    <>
      <div className="main">
        <div className="w-[100%] h-[100vh] back relative flex justify-center items-center "></div>
        <div className="flex justify-around items-center w-[1200px] absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min bg-white rounded-4xl h-[600px]">
          <div className="img flex justify-center items-center gap-5 w-[40%]">
            <img src={logo} alt="" srcset="" />
            <div className="para">
              <p className="text-2xl font-bold text-[#313131]">
                C.S.E DEPARTMENT
              </p>
              <p className="text-2xl font-bold text-[#313131]">
                MET ENGINEERING COLLEGE
              </p>
            </div>
          </div>
          <div className="login block w-[35%]">
            <form action="" onSubmit={handle}>
              <input
                name="password"
                type="password"
                className="w-full text-xl mt-5 py-4 px-5 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100 inp"
                placeholder="Enter Your Password"
                required={true}
              />
              <input
                name="Cpassword"
                type="password"
                className="w-full text-xl mt-5 py-4 px-5 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100 inp"
                placeholder="Confirm Your Password"
                required={true}
              />
              <input
                name="Roll"
                type="number"
                className="w-full text-xl mt-5 py-4 px-5 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100 inp"
                placeholder="Enter Your Roll No"
                required={true}
              />
              <span className={`ml-2 text-red-700 `}>{warn}</span>
              <input
                name="DOB"
                type="date"
                className="w-[100%] text-xl mt-5 inp  py-4 px-5"
                required={true}
              />
              <button
                className={`w-[100%] text-xl  py-4 ${dis ? "bg-[#85d2e5]" : "bg-[#16BBE5]  cursor-pointer"}  mt-5 but text-[#303030] font-bold `}
                disabled={dis}
              >
                {loading ? "Register..." : "Register"}
              </button>
            </form>
           <Link to={'/login'}> <p className="text-xl text-[#16BBE5] mt-4">Login as Student</p></Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
