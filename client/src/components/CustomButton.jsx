import React from 'react'

const CustomButton = ({ btnType, title, handleClick, styles }) => {
  return (
    <button
      type={btnType}
      className={`font-epilogue font-semibold text-[14px] leading-[22px] text-white min-h-[44px] px-5 rounded-lg hover:opacity-90 transition-colors duration-150 ${styles}`}
      onClick={handleClick}
    >
      {title}
    </button>
  )
}

export default CustomButton
