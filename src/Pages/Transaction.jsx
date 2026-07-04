import React, { useEffect } from 'react'
import icon from '../assets/Cell.svg'
import note from '../assets/Group 5.svg'
import { useNavigate } from 'react-router-dom';

function Transaction() {

  const navigate = useNavigate();
    useEffect(()=>{
    
      let roll = localStorage.getItem('token') 
      if (!roll) {
        navigate('/login')
      }
    })



    const data = [
        { code: "(CS3452)", name: "Theory of Computation",Transaction: "TXN_331526", regulate: '2020-2025', Amount:'14000',method:'UPI', download: icon },
        { code: "(CS3751)", name: "Data Structures",Transaction: "TXN_331526", regulate: '2020-2025', Amount:'16000',method:'Card',  download: icon },
        { code: "(CS3453)", name: "Cryptography and Cyber Security",Transaction: "TXN_331526", regulate: '2020-2025', Amount:'23000',method:'CARD', download: icon },
        { code: "(CS3852)", name: "Database Management System",Transaction: "TXN_331526", regulate: '2020-2025', Amount:'14000',method:'UPI', download: icon },
      ];
    

  return (
    <>
    <div className="overmain flex flex-col justify-center items-center">
         <div className="py-3 px-6 w-[80%] font-sans shadow mt-10 rounded-xl py-10">
          <div className="search flex justify-between items-center">
    
          <h3 className="text-[#1a2b4c] text-lg font-bold mb-3 pl-1">
            Transaction History
          </h3>
    
          <input type="search" className='bg-blue-100 w-60 px-3 py-2 rounded-xl' placeholder='Search'/>
          </div>
    
          <div className=" ">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className=" text-black font-bold text-sm sm:text-base tr">
                  <th className="py-3 px-5 ">Date</th>
                  <th className="py-3 px-5 text-center w-40">Transaction ID</th>
                  <th className="py-3 px-5 text-center w-60">Category</th>
                  <th className="py-3 px-5 text-center w-40">Amount</th>
                  <th className="py-3 px-5 text-center w-40">Method</th>
                  <th className="py-3 px-5 text-center flex ">Reciept</th>
                </tr>
              </thead>
    
              <tbody className="divide-y divide-[#cbdde6]">
           
                 {data.map((row, index) => (
                  <tr key={index} className=" text-[#333333] text-sm sm:text-base">
                    <td className="py-3 px-5 tr">
                      <span className="font-normal"> {row.regulate}</span>
                    </td>
                    
                    <td className="py-3 px-5 text-center  tr">
                      
                        <span className="text-black-500 font-bold text-sm">{row.Transaction}</span>
                    </td>
                    
                    <td className="py-3 px-5 text-center font-medium tr">
                      {row.name}
                    </td>
                    <td className="py-3 px-5 text-center font-medium tr">
                      {row.Amount}
                    </td>
                    <td className="py-3 px-5 text-center font-medium tr">
                      {row.method}
                    </td>
                    <td className="py-3 px-5 text-center font-medium tr">
                      <img src={row.download} alt="" srcset="" className='w-15' />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        
        <div className="note flex justify-between items-center mt-5">
          <div className="arr">
            <img src={note} alt="" srcset="" className='w-40' />
          </div>
          <div className="total">
            <p>Total Transaction: 4</p>
          </div>
        </div>
        </div>
        </div>
    </>
  )
}

export default Transaction