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
  const itemsPerPage = 9; // 3x3 grille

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
        <h1 className="font-epilogue font-semibold text-[18px] text-white text-left">
          {title} ({campaigns.length})
        </h1>

        {campaigns.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="font-epilogue text-[14px] text-[#808191]">Trier par:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-[#1c1c24] text-white font-epilogue text-[14px] rounded-[10px] border border-[#3a3a43] outline-none cursor-pointer"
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
          <p className="font-epilogue font-semibold text-[14px] leading-[30px] text-[#818183]">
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
        <div className="flex justify-center items-center gap-3 mt-[40px]">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-[10px] font-epilogue font-semibold text-[14px] ${
              currentPage === 1
                ? 'bg-[#3a3a43] text-[#808191] cursor-not-allowed'
                : 'bg-[#8c6dfd] text-white cursor-pointer hover:bg-[#7b5ce6]'
            }`}
          >
            Précédent
          </button>

          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-[40px] h-[40px] rounded-[10px] font-epilogue font-semibold text-[14px] ${
                  currentPage === index + 1
                    ? 'bg-[#8c6dfd] text-white'
                    : 'bg-[#1c1c24] text-[#808191] hover:bg-[#2c2f32]'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-[10px] font-epilogue font-semibold text-[14px] ${
              currentPage === totalPages
                ? 'bg-[#3a3a43] text-[#808191] cursor-not-allowed'
                : 'bg-[#8c6dfd] text-white cursor-pointer hover:bg-[#7b5ce6]'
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