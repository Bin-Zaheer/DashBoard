import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function DuesApproval() {

  const navigate = useNavigate();
    useEffect(()=>{
    
      let roll = localStorage.getItem('token') 
      if (!roll) {
        navigate('/login')
      }
    })


   const data = [
    { code: "(CS3452)", name: "Accountant", status: "pass", mark: "9/10" },
    { code: "(CS3751)", name: "Library", status: "fail", mark: "-" },
    { code: "(CS3453)", name: "Head Deapartment", status: "pass", mark: "8/10" },
    { code: "(CS3852)", name: "Administrative Office", status: "pass", mark: "10/10" },
    { code: "(CS3852)", name: "Principal", status: "pass", mark: "10/10" },
  ];


  return (
    <>
    <div className="overmain flex flex-col justify-center items-center ">
     <div className="py-6 px-6 w-[80%] font-sans shadow mt-10 rounded-xl flex justify-center items-center">
       <div className="w-[60%]   bg-white  p-3 text-lg font-semibold rounded-xl text-[#3b3d4c]">
            <div className="details ">
              <p>Dues & Approvals</p>
              <div className="flex justify-around items-center h-[300px]">
                <div className="flex flex-col gap-9">
                  <p>Name: John</p>
                  <p>Course: BE</p>
                  <p>Year: Third</p>
                  <p>Semester: 06</p>
                </div>
                <div className="flex flex-col gap-9">
                  <p>Register Number: 1926639952</p>
                  <p>Branch: Computer Science Engineering</p>
                  <p>50% Dues: Not Cleared</p>
                  <p>Pending Dues: 12000</p>
                </div>
              </div>
            </div>
          </div>


      <div className="  rounded-2xl flex flex-col justify-center items-center">
        <table className=" text-left overflow-hidden border-[#7da9c5]  border ">
          <thead className=''> 
            <tr className="bg-[#00b0e6] text-black font-bold text-sm sm:text-base text-center">
              <th className="py-3 px-5 border-r border-[#a5cde6]/1000">Faculty</th>
              <th className="py-3 px-5 text-center border-r border-[#a5cde6]/50 w-32">Approved</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#cbdde6] ">
            {data.map((row, index) => (
              <tr key={index} className="bg-[#c8dae6] text-[#333333] text-sm sm:text-base ">
                <td className="py-2 px-5 border-r border-[#cbdde6]">
                  <span className="font-semibold">{row.name}</span>
                </td>
                
                <td className="py-2 px-5 text-center border-r border-[#cbdde6]">
                  {row.status === "pass" ? (
                    <span className="text-green-600 font-bold text-lg">✓</span>
                  ) : (
                    <span className="text-red-500 font-bold text-lg">✕</span>
                  )}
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

export default DuesApproval