import React, { useState } from "react";
import logo from "../assets/logo.svg";
import { Link, redirect, useNavigate } from "react-router-dom";

function Login() {
  const user = JSON.parse(localStorage.getItem("data"));
  const [dis, setDis] = useState(true);
  const [roll, setRoll] = useState();
  const navigate = useNavigate();
  const [warn, setWarn] = useState();

  const [loading, setLoading] = useState(false);

function handle(e) {
  if (e.target.value.length >=7) {
    setDis(true)
  }else{
    setDis(false)
  }
}

  function login(e) {
    setLoading(true);
    e.preventDefault();
   

    const findUser = user.find(
      (i) =>
        e.target.password.value === i.password &&
        e.target.roll.value === i.Rollno &&
        e.target.DOB.value === i.DOB,
    );

    if (findUser) {
      localStorage.setItem("token", (100 * 41) / 10);
      setTimeout(() => {
        setLoading(false);
        navigate("/");
      }, 1000);
    } else {
      setLoading(false);
      alert("invalid Credentials");
    }
  }

  return (
    <>
      <div className="main">
        <div className="w-[100%] h-[100vh] back relative flex justify-center items-center "></div>
        <div className="flex justify-around items-center w-[1200px] absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min bg-white rounded-4xl h-[600px]">
          <div className="img flex justify-center items-center gap-5 w-[40%]">
            <img src={logo} alt="" />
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
            <form action="" onSubmit={login}>
              <input
                name="password"
                type="password"
                className="w-full text-xl mt-5 py-4 px-5 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100 inp"
                placeholder="Enter Your Password"
                required={true}
              />
              <input
                name="roll"
                type="number"
                className="w-full text-xl mt-5 py-4 px-5 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100 inp"
                placeholder="Enter Your Roll No"
                onChange={handle}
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
                className={`w-[100%] text-xl  py-4 ${dis ? "bg-[#85d2e5]" : "bg-[#16BBE5]"}  mt-5 but text-[#303030] font-bold cursor-pointer`}
                disabled={dis}
              >
                {loading ? "login..." : "login"}
              </button>
            </form>
            <Link to={"/Register"}>
              <p className="text-xl text-[#16BBE5] mt-4">Register as New</p>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
