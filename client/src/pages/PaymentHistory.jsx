import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom';

import { useStateContext } from '../context';
import { Loader } from '../components';
import { formatEther } from '../utils';

const PaymentHistory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [donations, setDonations] = useState([]);
  const navigate = useNavigate();

  const { contract, getCampaigns, getDonations, address } = useStateContext();

  const fetchAllDonations = useCallback(async () => {
    setIsLoading(true);
    try {
      const allCampaigns = await getCampaigns();
      const userDonations = [];

      for (let i = 0; i < allCampaigns.length; i++) {
        const campaignDonations = await getDonations(allCampaigns[i].pId);

        campaignDonations.forEach((donation) => {
          if (donation.donator.toLowerCase() === address?.toLowerCase()) {
            userDonations.push({
              campaignTitle: allCampaigns[i].title,
              campaignImage: allCampaigns[i].image,
              campaignOwner: allCampaigns[i].owner,
              campaignPId: allCampaigns[i].pId,
              amount: donation.donation,
            });
          }
        });
      }

      setDonations(userDonations);
    } catch (error) {
      console.error("Erreur lors de la récupération des donations:", error);
    }
    setIsLoading(false);
  }, [getCampaigns, getDonations, address]);

  useEffect(() => {
    if (contract && address) fetchAllDonations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, address]);

  const totalDonated = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);

  return (
    <div>
      {isLoading && <Loader />}

      <h1 className="font-epilogue font-semibold text-[20px] text-[#ededed] text-left">
        Historique des donations ({donations.length})
      </h1>

      {!address && (
        <p className="font-epilogue font-medium text-[14px] leading-[30px] text-[#71717a] mt-[20px]">
          Connectez votre wallet pour voir votre historique de donations.
        </p>
      )}

      {address && !isLoading && donations.length === 0 && (
        <p className="font-epilogue font-medium text-[14px] leading-[30px] text-[#71717a] mt-[20px]">
          Vous n'avez fait aucune donation pour le moment.
        </p>
      )}

      {/* Résumé */}
      {address && donations.length > 0 && (
        <div className="flex flex-wrap gap-4 mt-[20px] mb-[30px]">
          <div className="bg-[#0f0f12] rounded-xl p-4 flex-1 min-w-[200px] border border-[#1e1e23]">
            <p className="font-epilogue font-normal text-[13px] text-[#71717a]">Total donné</p>
            <p className="font-epilogue font-semibold text-[22px] text-[#22c55e] mt-1">
              {formatEther(totalDonated.toString())} ETH
            </p>
          </div>
          <div className="bg-[#0f0f12] rounded-xl p-4 flex-1 min-w-[200px] border border-[#1e1e23]">
            <p className="font-epilogue font-normal text-[13px] text-[#71717a]">Nombre de donations</p>
            <p className="font-epilogue font-semibold text-[22px] text-[#ededed] mt-1">
              {donations.length}
            </p>
          </div>
          <div className="bg-[#0f0f12] rounded-xl p-4 flex-1 min-w-[200px] border border-[#1e1e23]">
            <p className="font-epilogue font-normal text-[13px] text-[#71717a]">Campagnes soutenues</p>
            <p className="font-epilogue font-semibold text-[22px] text-[#ededed] mt-1">
              {new Set(donations.map(d => d.campaignPId)).size}
            </p>
          </div>
        </div>
      )}

      {/* Liste des donations */}
      {address && donations.length > 0 && (
        <div className="flex flex-col gap-2">
          {donations.map((donation, index) => (
            <div
              key={index}
              className="bg-[#0f0f12] rounded-xl p-4 flex flex-row items-center gap-4 cursor-pointer border border-[#1e1e23] hover:border-[#2a2a32] transition-colors duration-150"
              onClick={() => navigate(`/campaign-details/${donation.campaignTitle}`, { state: {
                title: donation.campaignTitle,
                image: donation.campaignImage,
                owner: donation.campaignOwner,
                pId: donation.campaignPId
              }})}
            >
              <img
                src={donation.campaignImage}
                alt={donation.campaignTitle}
                className="w-[52px] h-[52px] rounded-lg object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div className="flex-1">
                <h3 className="font-epilogue font-semibold text-[15px] text-[#ededed]">
                  {donation.campaignTitle}
                </h3>
                <p className="font-epilogue font-normal text-[12px] text-[#71717a] mt-1">
                  Créateur : {donation.campaignOwner.slice(0, 6)}...{donation.campaignOwner.slice(-4)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-epilogue font-semibold text-[15px] text-[#22c55e]">
                  {formatEther(donation.amount)} ETH
                </p>
                <p className="font-epilogue font-normal text-[12px] text-[#71717a] mt-1">
                  Donation #{index + 1}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PaymentHistory
