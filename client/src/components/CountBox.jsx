import React from 'react'

const CountBox = ({ title, value }) => {
  return (
    <div className="flex flex-col items-center w-[150px]">
      <h4 className="font-epilogue font-bold text-[28px] text-white p-3 bg-[#0f0f12] rounded-t-[10px] w-full text-center truncate border border-b-0 border-[#1e1e23]">{value}</h4>
      <p className="font-epilogue font-medium text-[13px] text-[#71717a] bg-[#141418] px-3 py-2 w-full rounded-b-[10px] text-center border border-t-0 border-[#1e1e23]">{title}</p>
    </div>
  )
}

export default CountBox
