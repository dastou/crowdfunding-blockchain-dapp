import React, { useState, useEffect, useCallback } from 'react'

import { useStateContext } from '../context';
import { Loader } from '../components';
import { formatEther, daysLeft } from '../utils';

const Withdraw = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);

  const { contract, getCampaigns, getDonations, address } = useStateContext();

  const fetchMyCampaignsWithDonations = useCallback(async () => {
    setIsLoading(true);
    try {
      const allCampaigns = await getCampaigns();
      const myCampaigns = allCampaigns.filter(
        (campaign) => campaign.owner.toLowerCase() === address?.toLowerCase()
      );

      const campaignsWithDonations = await Promise.all(
        myCampaigns.map(async (campaign) => {
          const donations = await getDonations(campaign.pId);
          return {
            ...campaign,
            donators: donations,
            remainingDays: daysLeft(campaign.deadline),
          };
        })
      );

      setCampaigns(campaignsWithDonations);
    } catch (error) {
      console.error("Erreur lors de la récupération des campagnes:", error);
    }
    setIsLoading(false);
  }, [getCampaigns, getDonations, address]);

  useEffect(() => {
    if (contract && address) fetchMyCampaignsWithDonations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, address]);

  const totalCollected = campaigns.reduce((sum, c) => sum + parseFloat(c.amountCollected), 0);
  const totalDonators = campaigns.reduce((sum, c) => sum + c.donators.length, 0);
  const activeCampaigns = campaigns.filter(c => c.remainingDays > 0).length;

  return (
    <div>
      {isLoading && <Loader />}

      <h1 className="font-epilogue font-semibold text-[20px] text-[#ededed] text-left">
        Tableau de bord - Fonds collectés
      </h1>

      {!address && (
        <p className="font-epilogue font-medium text-[14px] leading-[30px] text-[#71717a] mt-[20px]">
          Connectez votre wallet pour voir vos fonds collectés.
        </p>
      )}

      {address && !isLoading && campaigns.length === 0 && (
        <p className="font-epilogue font-medium text-[14px] leading-[30px] text-[#71717a] mt-[20px]">
          Vous n'avez créé aucune campagne pour le moment.
        </p>
      )}

      {/* Résumé global */}
      {address && campaigns.length > 0 && (
        <>
          {/* Info : transfert automatique */}
          <div className="bg-[#22c55e]/10 border border-[#22c55e]/20 rounded-xl p-4 mt-[20px] mb-[20px]">
            <p className="font-epilogue font-normal text-[14px] text-[#22c55e]">
              Les fonds sont automatiquement transférés sur votre wallet à chaque donation reçue. Aucun retrait manuel n'est nécessaire.
            </p>
          </div>

          {/* Statistiques */}
          <div className="flex flex-wrap gap-4 mb-[30px]">
            <div className="bg-[#0f0f12] rounded-xl p-4 flex-1 min-w-[200px] border border-[#1e1e23]">
              <p className="font-epilogue font-normal text-[13px] text-[#71717a]">Total collecté</p>
              <p className="font-epilogue font-semibold text-[22px] text-[#22c55e] mt-1">
                {formatEther(totalCollected.toString())} ETH
              </p>
            </div>
            <div className="bg-[#0f0f12] rounded-xl p-4 flex-1 min-w-[200px] border border-[#1e1e23]">
              <p className="font-epilogue font-normal text-[13px] text-[#71717a]">Total donateurs</p>
              <p className="font-epilogue font-semibold text-[22px] text-[#ededed] mt-1">
                {totalDonators}
              </p>
            </div>
            <div className="bg-[#0f0f12] rounded-xl p-4 flex-1 min-w-[200px] border border-[#1e1e23]">
              <p className="font-epilogue font-normal text-[13px] text-[#71717a]">Campagnes actives</p>
              <p className="font-epilogue font-semibold text-[22px] text-[#ededed] mt-1">
                {activeCampaigns} / {campaigns.length}
              </p>
            </div>
          </div>

          {/* Liste des campagnes avec détails */}
          <h2 className="font-epilogue font-semibold text-[15px] text-[#a1a1aa] mb-4 uppercase tracking-wider">
            Détails par campagne
          </h2>

          <div className="flex flex-col gap-3">
            {campaigns.map((campaign, index) => {
              const percentage = campaign.target > 0
                ? ((parseFloat(campaign.amountCollected) / parseFloat(campaign.target)) * 100).toFixed(1)
                : 0;
              const isExpired = campaign.remainingDays <= 0;

              return (
                <div key={index} className="bg-[#0f0f12] rounded-xl p-5 border border-[#1e1e23] hover:border-[#2a2a32] transition-colors duration-150">
                  {/* En-tête campagne */}
                  <div className="flex flex-row items-center gap-4 mb-4">
                    <img
                      src={campaign.image}
                      alt={campaign.title}
                      className="w-[72px] h-[72px] rounded-lg object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-epilogue font-semibold text-[15px] text-[#ededed]">
                          {campaign.title}
                        </h3>
                        {isExpired ? (
                          <span className="bg-[#ef4444] px-2 py-0.5 rounded-md text-[10px] text-white font-semibold uppercase tracking-wide">
                            Expirée
                          </span>
                        ) : (
                          <span className="bg-[#22c55e] px-2 py-0.5 rounded-md text-[10px] text-white font-semibold uppercase tracking-wide">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="font-epilogue font-normal text-[12px] text-[#71717a] mt-1">
                        {isExpired ? 'Campagne terminée' : `${campaign.remainingDays} jours restants`}
                      </p>
                    </div>
                  </div>

                  {/* Barre de progression */}
                  <div className="w-full h-[6px] progress-track mb-2">
                    <div
                      className="h-[6px] progress-fill"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between mb-4">
                    <p className="font-epilogue font-normal text-[12px] text-[#71717a]">
                      {formatEther(campaign.amountCollected)} ETH collecté
                    </p>
                    <p className="font-epilogue font-normal text-[12px] text-[#71717a]">
                      Objectif : {formatEther(campaign.target)} ETH ({percentage}%)
                    </p>
                  </div>

                  {/* Liste des donateurs */}
                  {campaign.donators.length > 0 ? (
                    <div className="bg-[#141418] rounded-lg p-3 border border-[#1e1e23]">
                      <p className="font-epilogue font-semibold text-[11px] text-[#71717a] uppercase tracking-wider mb-2">
                        Donateurs ({campaign.donators.length})
                      </p>
                      {campaign.donators.map((d, i) => (
                        <div key={i} className="flex justify-between items-center py-1.5 border-b border-[#1e1e23] last:border-0">
                          <p className="font-epilogue font-normal text-[12px] text-[#a1a1aa]">
                            {d.donator.slice(0, 6)}...{d.donator.slice(-4)}
                          </p>
                          <p className="font-epilogue font-semibold text-[12px] text-[#22c55e]">
                            {formatEther(d.donation)} ETH
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="font-epilogue font-normal text-[12px] text-[#71717a]">
                      Aucun donateur pour le moment
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  )
}

export default Withdraw
