import React from "react";
import profile from "../assets/profile image.svg";

function ProfileDetail() {
  return (
    <>
      <div className="detail flex justify-center items-center w-[100%] mt-5">
        <div className=" w-[80%] flex justify-around items-center gap-10">
          <div className="name w-[40%] h-[350px] bg-white shadow p-3 text-lg font-semibold rounded-xl text-[#3b3d4c]">
            <p>Your Profile</p>
            <div className="name flex flex-col justify-center items-center h-[100%]">
              <img src={profile} alt="" srcset="" className="w-30" />
              <p>John</p>
              <p>19244763794</p>
            </div>
          </div>

          <div className="w-[60%]   bg-white shadow p-3 text-lg font-semibold rounded-xl text-[#3b3d4c]">
            <div className="details ">
              <p>Personal Details</p>
              <div className="flex justify-around items-center h-[300px]">
                <div className="flex flex-col gap-4">
                  <p>DOB: 10.01.2004</p>
                  <p>Arrears: 4</p>
                  <p>Gender: mail</p>
                  <p>Degree: B.E</p>
                  <p>Department: CSE</p>
                </div>
                <div className="flex flex-col gap-4">
                  <p>Email: john99@gmail.com</p>
                  <p>Year/Sem Third/06</p>
                  <p>Mobile: 1924476594</p>
                  <p>Batch: 2000 - 2025</p>
                  <p>Accomodation: Day Scholar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileDetail;
