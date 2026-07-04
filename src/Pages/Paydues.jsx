import React, { useContext, useEffect, useState } from "react";
import pay from "../assets/Group 6.svg";
import Paypop from "../Components/Paypop";
import { Link, useNavigate } from "react-router";
import { ModelOpen } from "../Context/ModelOpen";

function PayDues() {
  const navigate = useNavigate();
  useEffect(() => {
    let roll = localStorage.getItem("token");
    if (!roll) {
      navigate("/login");
    }
  });
const [filt, setFilt] = useState()
  let { model, setModel } = useContext(ModelOpen);

  const data = [
    {
      id: "0",
      code: "(CS3452)",
      name: "Tiution Fee",
      fee: "100",
      total: "18000",
      paidy: "12000",
      pending: "1000",
      paid: true,
    },
    {
      id: "1",
      code: "(CS3751)",
      name: "Bus Fee",
      fee: "100",
      total: "18000",
      paidy: "-",
      pending: "1000",
      paid: false,
    },
    {
      id: "2",
      code: "(CS3453)",
      name: "Stationary",
      fee: "100",
      total: "18000",
      paidy: "12000",
      pending: "1000",
      paid: true,
    },
    {
      id: "3",
      code: "(CS3852)",
      name: "Sports & Placement",
      fee: "100",
      total: "18000",
      paidy: "-",
      pending: "1000",
      paid: false,
    },
    {
      id: "4",
      code: "(CS3852)",
      name: "Apparel",
      fee: "100",
      total: "18000",
      paidy: "12000",
      pending: "1000",
      paid: true,
    },
    {
      id: "5",
      code: "(CS3852)",
      name: "Examination Fee",
      fee: "100",
      total: "18000",
      paidy: "-",
      pending: "1000",
      paid: false,
    },
    {
      id: "6",
      code: "(CS3852)",
      name: "Fine",
      fee: "100",
      total: "18000",
      paidy: "12000",
      pending: "1000",
      paid: true,
    },
  ];

  return (
    <>
      <div className="overmain flex flex-col justify-center items-center">
        <div className="py-3 px-6 w-[80%] font-sans shadow mt-10 rounded-xl py-10">
          <div className="search flex justify-between items-center">
            <h3 className="text-[#1a2b4c] text-lg font-bold mb-3 pl-1">Dues</h3>
            <Link to={"/transaction"}>
              {" "}
              <button className="w-50 pl-4 pr-4 py-2 bg-blue-100 text-blue-900 border border-blue-200 rounded-xl outline-none cursor-pointer font-semibold">
                Transaction History
              </button>
            </Link>
          </div>

          <div className=" ">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className=" text-black font-bold text-sm sm:text-base tr">
                  <th className="py-3 px-5 ">Category</th>
                  <th className="py-3 px-5 text-center w-40">Monthly Pay</th>
                  <th className="py-3 px-5 text-center w-30">Total</th>
                  <th className="py-3 px-5 text-center w-30">Paid</th>
                  <th className="py-3 px-5 text-center w-30">Pending</th>
                  <th className="py-3 px-5 text-center w-30">Pay Now</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#cbdde6]">
                {data.map((row, index) => (
                  <tr
                    key={index}
                    className=" text-[#333333] text-sm sm:text-base"
                  >
                    <td className="py-2 px-5 tr">
                      <span className="font-normal"> {row.name}</span>
                    </td>

                    <td className="py-2 px-5 text-center  tr">
                      <span className="text-black-500 font-bold text-sm">
                        {row.fee}
                      </span>
                    </td>

                    <td className="py-2 px-5 text-center font-medium tr">
                      {row.total}
                    </td>
                    <td className="py-2 px-5 text-center font-medium tr">
                      {row.paidy}
                    </td>
                    <td className="py-2 px-5 text-center font-medium tr">
                      {row.pending}
                    </td>
                    <td className="py-2 px-5 text-center font-medium tr">
                      <button
                        className={`flex justify-center items-center gap-2 p-1 ${row.paid == true ? "bg-[#cbcbcb] , cursor-pointer" : "bg-[#f7f3f3] ,border-2"} rounded-2xl px-4`}
                        disabled={!row.paid}
                        onClick={() => {
                          setModel(true);
                          let fil = data.filter((i) => {
                            return i.id == index;
                          });
                          setFilt(fil)
                        }}
                      >
                        <img src={pay} alt="" srcset="" className="w-5" />
                        Pay
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="note flex justify-between items-center mt-5">
            <div className="arr flex bg-[#e2e2e2] py-2 px-3 rounded-xl gap-2">
              <p>Refund</p>
              <img src={pay} alt="" srcset="" className="" />
            </div>
            <div className="total text-sm">
              <p>Refund Nil</p>
            </div>
            <div className="total  text-sm">
              <p>Previous Pending Nil</p>
            </div>
            <div className="total text-sm">
              <p>Total Amount: 48000</p>
            </div>
            <div className="total text-sm">
              <p>Paid Amount: 14000</p>
            </div>
            <div className="total text-sm">
              <p>Pending Amount: 6000</p>
            </div>
          </div>
        </div>
      </div>
      <Paypop
        isOpen={model}
        onClose={() => {
          setModel(false);
        }}
        data={filt}
        />
    </>
  );
}

export default PayDues;
