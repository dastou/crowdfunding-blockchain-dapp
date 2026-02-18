import React, { useState, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { useStateContext } from '../context';
import { CountBox, CustomButton, Loader } from '../components';
import { calculateBarPercentage, daysLeft, formatEther } from '../utils';
import { thirdweb } from '../assets';

const CampaignDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { donate, getDonations, contract, address, getCampaigns } = useStateContext();

  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [donators, setDonators] = useState([]);
  const [imageError, setImageError] = useState(false);
  const [ownerCampaignCount, setOwnerCampaignCount] = useState(0);

  const remainingDays = daysLeft(state.deadline);
  const isOwner = address && state.owner.toLowerCase() === address.toLowerCase();

  const fetchDonators = useCallback(async () => {
    const data = await getDonations(state.pId);
    setDonators(data);
  }, [getDonations, state.pId]);

  const fetchOwnerCampaignCount = useCallback(async () => {
    const allCampaigns = await getCampaigns();
    const count = allCampaigns.filter(campaign =>
      campaign.owner.toLowerCase() === state.owner.toLowerCase()
    ).length;
    setOwnerCampaignCount(count);
  }, [getCampaigns, state.owner]);

  useEffect(() => {
    if(contract) {
      fetchDonators();
      fetchOwnerCampaignCount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract])

  const handleDonate = async () => {
    if(!address) {
      toast.error('Veuillez connecter votre wallet pour faire un don');
      return;
    }

    if(!amount || amount <= 0) {
      toast.error('Veuillez entrer un montant valide supérieur à 0');
      return;
    }

    if(remainingDays <= 0) {
      toast.error('Cette campagne est expirée. Vous ne pouvez plus faire de don.');
      return;
    }

    if(state.owner.toLowerCase() === address.toLowerCase()) {
      toast.error('Vous ne pouvez pas faire un don à votre propre campagne');
      return;
    }

    setIsLoading(true);

    try {
      await donate(state.pId, amount);
      await fetchDonators();
      toast.success('Don effectué avec succès ! Merci pour votre soutien.');
      navigate('/');
    } catch (error) {
      console.error('Erreur lors de la donation:', error);
      toast.error(error.message || 'Erreur lors de la donation. Vérifiez que vous avez assez d\'ETH et réessayez.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      {isLoading && <Loader />}

      {/* Badge statut campagne */}
      <div className="flex items-center gap-3 mb-6">
        <h1 className="font-epilogue font-bold text-[24px] text-[#ededed]">{state.title}</h1>
        {remainingDays <= 0 && (
          <span className="bg-[#ef4444] px-2.5 py-1 rounded-md">
            <p className="font-epilogue font-semibold text-[10px] text-white uppercase tracking-wide">Expirée</p>
          </span>
        )}
        {remainingDays > 0 && remainingDays <= 7 && (
          <span className="bg-[#f59e0b] px-2.5 py-1 rounded-md">
            <p className="font-epilogue font-semibold text-[10px] text-white uppercase tracking-wide">Bientôt terminée</p>
          </span>
        )}
      </div>

      <div className="w-full flex md:flex-row flex-col mt-10 gap-[30px]">
        <div className="flex-1 flex-col">
          {!imageError ? (
            <img
              src={state.image}
              alt="campaign"
              className="w-full h-[410px] object-cover rounded-xl"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-[410px] bg-[#141418] rounded-xl flex items-center justify-center border border-[#1e1e23]">
              <p className="font-epilogue font-medium text-[16px] text-[#52525b]">Image non disponible</p>
            </div>
          )}
          <div className="relative w-full h-[5px] progress-track mt-2">
            <div className="absolute h-full progress-fill" style={{ width: `${calculateBarPercentage(state.target, state.amountCollected)}%`, maxWidth: '100%'}}>
            </div>
          </div>
        </div>

        <div className="flex md:w-[150px] w-full flex-wrap justify-between gap-[30px]">
          <CountBox title="Jours restants" value={remainingDays} />
          <CountBox title={`Collecté sur ${formatEther(state.target)} ETH`} value={`${formatEther(state.amountCollected)} ETH`} />
          <CountBox title="Total donateurs" value={donators.length} />
        </div>
      </div>

      <div className="mt-[60px] flex lg:flex-row flex-col gap-5">
        <div className="flex-[2] flex flex-col gap-[40px]">
          <div>
            <h4 className="font-epilogue font-semibold text-[14px] text-[#71717a] uppercase tracking-wider">Créateur</h4>

            <div className="mt-[20px] flex flex-row items-center flex-wrap gap-[14px]">
              <div className="w-[48px] h-[48px] flex items-center justify-center rounded-full bg-[#141418] border border-[#1e1e23]">
                <img src={thirdweb} alt="user" className="w-[60%] h-[60%] object-contain"/>
              </div>
              <div>
                <h4 className="font-epilogue font-semibold text-[14px] text-[#ededed] break-all">{state.owner}</h4>
                <p className="mt-[4px] font-epilogue font-normal text-[12px] text-[#71717a]">
                  {ownerCampaignCount} {ownerCampaignCount > 1 ? 'Campagnes' : 'Campagne'}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-epilogue font-semibold text-[14px] text-[#71717a] uppercase tracking-wider">Description</h4>

              <div className="mt-[20px]">
                <p className="font-epilogue font-normal text-[15px] text-[#a1a1aa] leading-[26px] text-justify">{state.description}</p>
              </div>
          </div>

          <div>
            <h4 className="font-epilogue font-semibold text-[14px] text-[#71717a] uppercase tracking-wider">Donateurs</h4>

              <div className="mt-[20px] flex flex-col gap-3">
                {donators.length > 0 ? donators.map((item, index) => (
                  <div key={`${item.donator}-${index}`} className="flex justify-between items-center gap-4 py-2 border-b border-[#1e1e23] last:border-0">
                    <p className="font-epilogue font-normal text-[14px] text-[#a1a1aa] leading-[26px] break-all">{index + 1}. {item.donator}</p>
                    <p className="font-epilogue font-medium text-[14px] text-[#22c55e] leading-[26px]">{formatEther(item.donation)} ETH</p>
                  </div>
                )) : (
                  <p className="font-epilogue font-normal text-[14px] text-[#71717a] leading-[26px]">Aucun donateur pour le moment. Soyez le premier !</p>
                )}
              </div>
          </div>
        </div>

        <div className="flex-1">
          <h4 className="font-epilogue font-semibold text-[14px] text-[#71717a] uppercase tracking-wider">Financer</h4>

          <div className="mt-[20px] flex flex-col p-4 bg-[#0f0f12] rounded-xl border border-[#1e1e23]">
            <p className="font-epilogue font-medium text-[18px] leading-[30px] text-center text-[#71717a]">
              Financer la campagne
            </p>
            <div className="mt-[30px]">
              <input
                type="number"
                placeholder="ETH 0.1"
                step="0.01"
                className="w-full py-[10px] sm:px-[20px] px-[15px] outline-none border border-[#1e1e23] bg-[#141418] font-epilogue text-[#ededed] text-[16px] leading-[30px] placeholder:text-[#52525b] rounded-lg focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]/20 transition-colors duration-150"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <div className="my-[20px] p-4 bg-[#141418] rounded-lg border border-[#1e1e23]">
                <h4 className="font-epilogue font-semibold text-[14px] leading-[22px] text-[#ededed]">Soutenez parce que vous y croyez.</h4>
                <p className="mt-[20px] font-epilogue font-normal leading-[22px] text-[#71717a]">Soutenez le projet sans contrepartie, simplement parce qu'il vous parle.</p>
              </div>

              <CustomButton
                btnType="button"
                title={
                  !address
                    ? "Connectez votre wallet"
                    : isOwner
                    ? "Votre campagne"
                    : remainingDays <= 0
                    ? "Campagne expirée"
                    : "Financer la campagne"
                }
                styles={`w-full ${
                  !address || remainingDays <= 0 || isOwner
                    ? 'bg-[#52525b] cursor-not-allowed'
                    : 'bg-[#6366f1]'
                }`}
                handleClick={handleDonate}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CampaignDetails
