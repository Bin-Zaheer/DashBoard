import React, { useContext } from "react";
import { ModelOpen } from "../Context/ModelOpen";

function Paypop({ isOpen, onClose, data }) {
  console.log(data);



  let { model, setModel } = useContext(ModelOpen);

  if (!isOpen) return null;
  return (
   <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
        <div className="bg-white w-full max-w-xl rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
          <h2 className="text-xl font-bold text-[#1e3a5f] underline underline-offset-8 decoration-2 mb-6">
            Pay Dues
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500">
                Category
              </label>
              <input
                type="text"
                value={data.name}
                disabled
                className="w-full bg-[#e2e4e6] text-[#1e3a5f] font-medium px-4 py-2.5 rounded-xl outline-none border border-transparent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500">
                Total
              </label>
              <input
                type="text"
                value={data.total}
                disabled
                className="w-full bg-[#e2e4e6] text-[#1e3a5f] font-medium px-4 py-2.5 rounded-xl outline-none border border-transparent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500">
                Paid Amount
              </label>
              <input
                type="text"
                value={data.paidy}
                disabled
                className="w-full bg-[#e2e4e6] text-[#1e3a5f] font-medium px-4 py-2.5 rounded-xl outline-none border border-transparent"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500">
                Pending Amount
              </label>
              <input
                type="text"
                value={data.pending}
                disabled
                className="w-full bg-[#e2e4e6] text-[#1e3a5f] font-medium px-4 py-2.5 rounded-xl outline-none border border-transparent"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500">
                Enter a Amount to Pay
              </label>
              <input
                type="number"
                placeholder="500"
                className="w-full bg-[#e2e4e6] text-gray-800 font-medium px-4 py-2.5 rounded-xl outline-none border border-transparent focus:border-blue-400 focus:bg-gray-100 transition-all"
              />
            </div>
            <div className="flex items-end justify-end gap-3 mt-4 md:mt-0">
              <button className="bg-[#8b9bb4] hover:bg-[#7687a1] text-white p-2.5 rounded-xl transition-colors shadow-sm flex items-center justify-center w-12 h-11">
                <svg
                  onClick={() => {
                    setModel(false);
                  }}
                  xmlns="http://w3.org"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <button
                onClick={() => {
                  setModel(false);
                }}
                className="bg-[#00b4d8] hover:bg-[#0096b4] text-white font-semibold px-8 py-2.5 rounded-xl transition-all shadow-sm h-11 min-w-[100px]"
              >
                Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Paypop;
