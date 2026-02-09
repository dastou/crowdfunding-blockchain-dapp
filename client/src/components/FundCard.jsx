import React, { useState } from 'react';

import { tagType, thirdweb } from '../assets';
import { daysLeft, formatEther } from '../utils';

const FundCard = ({ owner, title, description, target, deadline, amountCollected, image, handleClick }) => {
  const remainingDays = daysLeft(deadline);
  const isExpired = remainingDays <= 0;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="sm:w-[288px] w-full rounded-[15px] bg-[#1c1c24] cursor-pointer relative" onClick={handleClick}>
      {!imageError ? (
        <img
          src={image}
          alt="fund"
          className="w-full h-[158px] object-cover rounded-[15px]"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-[158px] bg-[#3a3a43] rounded-[15px] flex items-center justify-center">
          <p className="font-epilogue font-semibold text-[14px] text-[#808191]">Image non disponible</p>
        </div>
      )}

      {isExpired && (
        <div className="absolute top-2 right-2 bg-[#f87171] px-3 py-1 rounded-[5px]">
          <p className="font-epilogue font-semibold text-[10px] text-white uppercase">Expirée</p>
        </div>
      )}

      <div className="flex flex-col p-4">
        <div className="flex flex-row items-center mb-[18px]">
          <img src={tagType} alt="tag" className="w-[17px] h-[17px] object-contain"/>
          <p className="ml-[12px] mt-[2px] font-epilogue font-medium text-[12px] text-[#808191]">Éducation</p>
        </div>

        <div className="block">
          <h3 className="font-epilogue font-semibold text-[16px] text-white text-left leading-[26px] truncate">{title}</h3>
          <p className="mt-[5px] font-epilogue font-normal text-[#808191] text-left leading-[18px] truncate">{description}</p>
        </div>

        <div className="flex justify-between flex-wrap mt-[15px] gap-2">
          <div className="flex flex-col">
            <h4 className="font-epilogue font-semibold text-[14px] text-[#b2b3bd] leading-[22px]">{formatEther(amountCollected)} ETH</h4>
            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-[#808191] sm:max-w-[120px] truncate">Collecté sur {formatEther(target)} ETH</p>
          </div>
          <div className="flex flex-col">
            <h4 className={`font-epilogue font-semibold text-[14px] leading-[22px] ${isExpired ? 'text-[#f87171]' : 'text-[#b2b3bd]'}`}>
              {isExpired ? '0' : remainingDays}
            </h4>
            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-[#808191] sm:max-w-[120px] truncate">
              {isExpired ? 'Terminée' : 'Jours restants'}
            </p>
          </div>
        </div>

        <div className="flex items-center mt-[20px] gap-[12px]">
          <div className="w-[30px] h-[30px] rounded-full flex justify-center items-center bg-[#13131a]">
            <img src={thirdweb} alt="user" className="w-1/2 h-1/2 object-contain"/>
          </div>
          <p className="flex-1 font-epilogue font-normal text-[12px] text-[#808191] truncate">par <span className="text-[#b2b3bd]">{owner}</span></p>
        </div>
      </div>
    </div>
  )
}

export default FundCard