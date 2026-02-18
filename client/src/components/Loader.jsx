import React from 'react'

import { loader } from '../assets';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-10 h-screen loader-backdrop flex items-center justify-center flex-col">
      <img src={loader} alt="loader" className="w-[80px] h-[80px] object-contain loader-spin"/>
      <p className="mt-[20px] font-epilogue font-semibold text-[16px] text-[#ededed] text-center">
        Transaction en cours<br />
        <span className="text-[#71717a] font-normal text-[14px]">Veuillez patienter...</span>
      </p>
    </div>
  )
}

export default Loader
