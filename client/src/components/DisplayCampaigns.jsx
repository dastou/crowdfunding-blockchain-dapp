import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from "uuid";
import FundCard from './FundCard';
import { loader } from '../assets';
import { useStateContext } from '../context';

const DisplayCampaigns = ({ title, isLoading, campaigns }) => {
  const navigate = useNavigate();
  const { sortBy, setSortBy } = useStateContext();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const handleNavigate = (campaign) => {
    navigate(`/campaign-details/${campaign.title}`, { state: campaign })
  }

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCampaigns = campaigns.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(campaigns.length / itemsPerPage);

  return (
    <div>
      {/* Header avec titre et tri */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-[20px]">
        <h1 className="font-epilogue font-semibold text-[20px] text-[#ededed] text-left">
          {title} ({campaigns.length})
        </h1>

        {campaigns.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="font-epilogue text-[13px] text-[#71717a]">Trier par:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-[#0f0f12] text-[#ededed] font-epilogue text-[13px] rounded-lg border border-[#1e1e23] outline-none cursor-pointer hover:border-[#2a2a32] focus:border-[#6366f1] transition-colors duration-150"
            >
              <option value="date">Date de fin</option>
              <option value="amount">Montant collecté</option>
              <option value="popularity">Popularité</option>
            </select>
          </div>
        )}
      </div>

      <div className="flex flex-wrap mt-[20px] gap-[26px]">
        {isLoading && (
          <img src={loader} alt="loader" className="w-[100px] h-[100px] object-contain" />
        )}

        {!isLoading && campaigns.length === 0 && (
          <p className="font-epilogue font-medium text-[14px] leading-[30px] text-[#71717a]">
            Aucune campagne n'a encore été créée
          </p>
        )}

        {!isLoading && campaigns.length > 0 && currentCampaigns.map((campaign) => <FundCard
          key={uuidv4()}
          {...campaign}
          handleClick={() => handleNavigate(campaign)}
        />)}
      </div>

      {/* Pagination */}
      {!isLoading && campaigns.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-2 mt-[40px]">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg font-epilogue font-medium text-[13px] ${
              currentPage === 1
                ? 'bg-[#141418] text-[#52525b] cursor-not-allowed'
                : 'bg-[#141418] text-[#a1a1aa] cursor-pointer hover:bg-[#1a1a1f] hover:text-[#ededed] transition-colors duration-150'
            }`}
          >
            Précédent
          </button>

          <div className="flex gap-1">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-[36px] h-[36px] rounded-lg font-epilogue font-medium text-[13px] ${
                  currentPage === index + 1
                    ? 'bg-[#6366f1] text-white'
                    : 'bg-[#141418] text-[#71717a] hover:bg-[#1a1a1f] hover:text-[#ededed] transition-colors duration-150'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg font-epilogue font-medium text-[13px] ${
              currentPage === totalPages
                ? 'bg-[#141418] text-[#52525b] cursor-not-allowed'
                : 'bg-[#141418] text-[#a1a1aa] cursor-pointer hover:bg-[#1a1a1f] hover:text-[#ededed] transition-colors duration-150'
            }`}
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  )
}

export default DisplayCampaigns
