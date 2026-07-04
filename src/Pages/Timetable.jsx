import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import Spline from '@splinetool/react-spline';


function Timetable() {

  const navigate = useNavigate();
    useEffect(()=>{
    
      let roll = localStorage.getItem('token') 
      if (!roll) {
        navigate('/login')
      }
    })



    const headers = [
    { title: "Day/Period", sub: "" },
    { title: "I", sub: "9:30-10:30" },
    { title: "10:30-10:45", sub: "" },
    { title: "II", sub: "10:45-11:45" },
    { title: "III", sub: "11:45-12:45" },
    { title: "12:45-1:15", sub: "" },
    { title: "IV", sub: "1:15-2:15" },
    { title: "V", sub: "2:15-3:15" },
    { title: "3:15-3:30", sub: "" },
    { title: "VI", sub: "3:30-4:00" },
  ];

   const schedule = [
    { day: "Monday", periods: ["CS3452", "CS3751", "CS3453", "CS3852", "CS3852", "CS3453"] },
    { day: "Tuesday", periods: ["CS3852", "CS3852", "CS3452", "CS3751", "CS3453", "CS3452"] },
    { day: "Wednesday", periods: ["CS3453", "CS3852", "CS3452", "CS3852", "CS3452", "CS3453"] },
    { day: "Thursday", periods: ["CS3452", "CS3852", "CS3852", "CS3453", "CS3751", "CS3452"] },
    { day: "Friday", periods: ["CS3751", "CS3453", "CS3452", "CS3751", "CS3852", "CS3453"] },
  ];


  return (
   <>
    <div className="overmain flex flex-col justify-center items-center ">
     <div className="py-3 px-6 w-[95%]  font-sans shadow mt-10 rounded-xl">
  <h3 className="text-[#1a2b4c] text-lg font-bold mb-3 pl-1">
        Time Table
      </h3>
    
      <div className="w-full p-4 overflow-x-auto select-none bg-slate-50">
      <div className=" border-2 border-sky-300 rounded-3xl overflow-hidden bg-white shadow-md">
        <table className="w-full border-collapse text-center table-fixed">
          <thead>
            <tr className="bg-sky-400 text-sky-950 border-b-2 border-sky-300 font-bold">
              {headers.map((col, idx) => (
                <th key={idx} className="p-3 border-r border-sky-300 last:border-0 text-sm h-[75px]">
                  <div>{col.title}</div>
                  {col.sub && <div className="text-xs font-normal text-sky-900 mt-1">{col.sub}</div>}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {schedule.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-sky-200 last:border-0 hover:bg-sky-50/50 transition-colors">
                <td className="bg-sky-300/80 text-sky-950 font-bold p-4 border-r border-sky-300 text-sm w-[12%]">
                  {row.day}
                </td>

                <td className="p-4 border-r border-sky-200 text-sm font-medium text-slate-700">{row.periods[0]}</td>
                {rowIndex === 0 && (
                  <td rowSpan={5} className="bg-sky-200/70 text-sky-900 font-semibold border-r border-sky-300 text-base writing-mode-vertical vertical-text tracking-wider">
                    Break
                  </td>
                )}

                <td className="p-4 border-r border-sky-200 text-sm font-medium text-slate-700">{row.periods[1]}</td>
                <td className="p-4 border-r border-sky-200 text-sm font-medium text-slate-700">{row.periods[2]}</td>

                {rowIndex === 0 && (
                  <td rowSpan={5} className="bg-sky-200/70 text-sky-900 font-semibold border-r border-sky-300 text-base writing-mode-vertical vertical-text tracking-wider">
                    Lunch
                  </td>
                )}

                <td className="p-4 border-r border-sky-200 text-sm font-medium text-slate-700">{row.periods[3]}</td>
                <td className="p-4 border-r border-sky-200 text-sm font-medium text-slate-700">{row.periods[4]}</td>

                {rowIndex === 0 && (
                  <td rowSpan={5} className="bg-sky-200/70 text-sky-900 font-semibold border-r border-sky-300 text-base writing-mode-vertical vertical-text tracking-wider">
                    Break
                  </td>
                )}

                <td className="p-4 border-r border-sky-200 last:border-0 text-sm font-medium text-slate-700">{row.periods[5]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
      <div className="w-[60%]   bg-white  p-3 text-lg font-semibold rounded-xl text-[#3b3d4c]">
            <div className="details ">
              <p>Details</p>
              <div className="flex   h-[200px]">
                <div className="flex flex-col gap-2 ml-12 list-decimal mt-3">
                  <li>Theory Of Computation. (C446B52) - Mr. Smith</li>
                  <li>Data Structure (C446B52) - Ms. Priya</li>
                  <li>Cytography & Cyber Security (C21499) - Mr. Rajesh</li>
                  <li>DataBase MAnagement System (C6B764)  Mr. Jennifer</li>
                </div>
              
              </div>
            </div>
          </div>
     </div>
     </div>
   </>
  )
}

export default Timetable