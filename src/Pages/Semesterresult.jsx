import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function SemesterResult() {

  const navigate = useNavigate();
    useEffect(()=>{
    
      let roll = localStorage.getItem('token') 
      if (!roll) {
        navigate('/login')
      }
    })



  const data = [
    { code: "(CS3452)", name: "Theory of Computation", status: "pass", mark: "A+" },
    { code: "(CS3751)", name: "Data Structures", status: "fail", mark: "C+" },
    { code: "(CS3453)", name: "Cryptography and Cyber Security", status: "pass", mark: "A+" },
    { code: "(CS3852)", name: "Database Management System", status: "pass", mark: "B+" },
  ];


  return (
    <>
    <div className="overmain flex flex-col justify-center items-center ">
     <div className="py-3 px-6 w-[80%] font-sans shadow mt-10 rounded-xl">
      <h3 className="text-[#1a2b4c] text-lg font-bold mb-3 pl-1">
        First Semester
      </h3>

      <div className="overflow-hidden border border-[#a5cde6] rounded-xl shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#00b0e6] text-white font-bold text-sm sm:text-base">
              <th className="py-3 px-5 border-r border-[#a5cde6]/50">Subject Name</th>
              <th className="py-3 px-5 text-center w-90">Mark</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#cbdde6]">
            {data.map((row, index) => (
              <tr key={index} className="bg-[#f4f9fc] text-[#333333] text-sm sm:text-base">
                <td className="py-3 px-5 border-r border-[#cbdde6]">
                  <span className="font-normal">{row.code} {row.name}</span>
                </td>
                
                <td className="py-3 px-5 text-center border-r border-[#cbdde6]">
                 
                    <span className="text-red-500 font-bold text-lg">{row.mark}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
     <div className="overmain flex flex-col justify-center items-center ">
     <div className="py-3 px-6 w-[80%] font-sans shadow mt-10 rounded-xl">
      <h3 className="text-[#1a2b4c] text-lg font-bold mb-3 pl-1">
        Second Semester
      </h3>

      <div className="overflow-hidden border border-[#a5cde6] rounded-xl shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#00b0e6] text-white font-bold text-sm sm:text-base">
              <th className="py-3 px-5 border-r border-[#a5cde6]/50">Subject Name</th>
              <th className="py-3 px-5 text-center w-90">Mark</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#cbdde6]">
            {data.map((row, index) => (
              <tr key={index} className="bg-[#f4f9fc] text-[#333333] text-sm sm:text-base">
                <td className="py-3 px-5 border-r border-[#cbdde6]">
                  <span className="font-normal">{row.code} {row.name}</span>
                </td>
                
                <td className="py-3 px-5 text-center border-r border-[#cbdde6]">
                 
                    <span className="text-red-500 font-bold text-lg">{row.mark}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
    </>
  )
}

export default SemesterResult