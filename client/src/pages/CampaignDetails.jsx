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
    // Validation 1 : Vérifier que le wallet est connecté
    if(!address) {
      toast.error('Veuillez connecter votre wallet pour faire un don');
      return;
    }

    // Validation 2 : Vérifier que le montant est valide
    if(!amount || amount <= 0) {
      toast.error('Veuillez entrer un montant valide supérieur à 0');
      return;
    }

    // Validation 3 : Vérifier que la campagne n'est pas expirée
    if(remainingDays <= 0) {
      toast.error('Cette campagne est expirée. Vous ne pouvez plus faire de don.');
      return;
    }

    // Validation 4 : Empêcher de donner à sa propre campagne
    if(state.owner.toLowerCase() === address.toLowerCase()) {
      toast.error('Vous ne pouvez pas faire un don à votre propre campagne');
      return;
    }

    setIsLoading(true);

    try {
      await donate(state.pId, amount);
      // Rafraîchir les données des donateurs après donation réussie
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
        <h1 className="font-epilogue font-semibold text-[24px] text-white">{state.title}</h1>
        {remainingDays <= 0 && (
          <span className="bg-[#f87171] px-3 py-1 rounded-[5px]">
            <p className="font-epilogue font-semibold text-[10px] text-white uppercase">Expirée</p>
          </span>
        )}
        {remainingDays > 0 && remainingDays <= 7 && (
          <span className="bg-[#fbbf24] px-3 py-1 rounded-[5px]">
            <p className="font-epilogue font-semibold text-[10px] text-white uppercase">Bientôt terminée</p>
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
            <div className="w-full h-[410px] bg-[#3a3a43] rounded-xl flex items-center justify-center">
              <p className="font-epilogue font-semibold text-[18px] text-[#808191]">Image non disponible</p>
            </div>
          )}
          <div className="relative w-full h-[5px] bg-[#3a3a43] mt-2">
            <div className="absolute h-full bg-[#4acd8d]" style={{ width: `${calculateBarPercentage(state.target, state.amountCollected)}%`, maxWidth: '100%'}}>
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
            <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Créateur</h4>

            <div className="mt-[20px] flex flex-row items-center flex-wrap gap-[14px]">
              <div className="w-[52px] h-[52px] flex items-center justify-center rounded-full bg-[#2c2f32] cursor-pointer">
                <img src={thirdweb} alt="user" className="w-[60%] h-[60%] object-contain"/>
              </div>
              <div>
                <h4 className="font-epilogue font-semibold text-[14px] text-white break-all">{state.owner}</h4>
                <p className="mt-[4px] font-epilogue font-normal text-[12px] text-[#808191]">
                  {ownerCampaignCount} {ownerCampaignCount > 1 ? 'Campagnes' : 'Campagne'}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Description</h4>

              <div className="mt-[20px]">
                <p className="font-epilogue font-normal text-[16px] text-[#808191] leading-[26px] text-justify">{state.description}</p>
              </div>
          </div>

          <div>
            <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Donateurs</h4>

              <div className="mt-[20px] flex flex-col gap-4">
                {donators.length > 0 ? donators.map((item, index) => (
                  <div key={`${item.donator}-${index}`} className="flex justify-between items-center gap-4">
                    <p className="font-epilogue font-normal text-[16px] text-[#b2b3bd] leading-[26px] break-ll">{index + 1}. {item.donator}</p>
                    <p className="font-epilogue font-normal text-[16px] text-[#808191] leading-[26px] break-ll">{formatEther(item.donation)} ETH</p>
                  </div>
                )) : (
                  <p className="font-epilogue font-normal text-[16px] text-[#808191] leading-[26px] text-justify">Aucun donateur pour le moment. Soyez le premier !</p>
                )}
              </div>
          </div>
        </div>

        <div className="flex-1">
          <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Financer</h4>   

          <div className="mt-[20px] flex flex-col p-4 bg-[#1c1c24] rounded-[10px]">
            <p className="font-epilogue fount-medium text-[20px] leading-[30px] text-center text-[#808191]">
              Financer la campagne
            </p>
            <div className="mt-[30px]">
              <input 
                type="number"
                placeholder="ETH 0.1"
                step="0.01"
                className="w-full py-[10px] sm:px-[20px] px-[15px] outline-none border-[1px] border-[#3a3a43] bg-transparent font-epilogue text-white text-[18px] leading-[30px] placeholder:text-[#4b5264] rounded-[10px]"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <div className="my-[20px] p-4 bg-[#13131a] rounded-[10px]">
                <h4 className="font-epilogue font-semibold text-[14px] leading-[22px] text-white">Soutenez parce que vous y croyez.</h4>
                <p className="mt-[20px] font-epilogue font-normal leading-[22px] text-[#808191]">Soutenez le projet sans contrepartie, simplement parce qu'il vous parle.</p>
              </div>

              <CustomButton
                btnType="button"
                title={
                  !address
                    ? "Connectez votre wallet"
                    : remainingDays <= 0
                    ? "Campagne expirée"
                    : "Financer la campagne"
                }
                styles={`w-full ${
                  !address || remainingDays <= 0
                    ? 'bg-[#808191] cursor-not-allowed'
                    : 'bg-[#8c6dfd]'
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