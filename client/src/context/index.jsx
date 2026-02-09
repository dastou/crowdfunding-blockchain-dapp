import React, { useContext, createContext, useState, useEffect } from 'react';

import { useAddress, useContract, useMetamask, useContractWrite } from '@thirdweb-dev/react';
import { ethers } from 'ethers';

const StateContext = createContext();

export const StateContextProvider = ({ children }) => {
  const { contract } = useContract('0x829e89d8b65637db4ae2b06df32c86d5c48ddd08');
  const { mutateAsync: createCampaign } = useContractWrite(contract, 'createCampaign');

  const address = useAddress();
  const connect = useMetamask();

  // États pour recherche et tri
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date', 'amount', 'popularity'

  // État pour le thème (mode sombre/clair)
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Appliquer le thème au body
  useEffect(() => {
    if (isDarkMode) {
      document.body.style.backgroundColor = '#13131a';
    } else {
      document.body.style.backgroundColor = '#f8f9fa';
    }
  }, [isDarkMode]);

  const publishCampaign = async (form) => {
    try {
      const data = await createCampaign({
				args: [
					address, // owner
					form.title, // title
					form.description, // description
					form.target,
					new Date(form.deadline).getTime(), // deadline,
					form.image,
				],
			});

      console.log("contract call success", data);
      return { success: true, data };
    } catch (error) {
      console.log("contract call failure", error);

      // Analyser le type d'erreur pour donner un message plus précis
      let errorMessage = "Erreur lors de la création de la campagne";

      if (error.message?.includes("user rejected")) {
        errorMessage = "Transaction annulée par l'utilisateur";
      } else if (error.message?.includes("insufficient funds")) {
        errorMessage = "Fonds insuffisants pour payer les frais de gas";
      } else if (error.message?.includes("network")) {
        errorMessage = "Erreur de connexion au réseau blockchain";
      }

      throw new Error(errorMessage);
    }
  }

  const getCampaigns = async () => {
    try {
      const campaigns = await contract.call('getCampaigns');

      const parsedCampaings = campaigns.map((campaign, i) => ({
        owner: campaign.owner,
        title: campaign.title,
        description: campaign.description,
        target: ethers.utils.formatEther(campaign.target.toString()),
        deadline: campaign.deadline.toNumber(),
        amountCollected: ethers.utils.formatEther(campaign.amountCollected.toString()),
        image: campaign.image,
        pId: i
      }));

      return parsedCampaings;
    } catch (error) {
      console.error("Erreur lors de la récupération des campagnes:", error);
      return [];
    }
  }

  const getUserCampaigns = async () => {
    const allCampaigns = await getCampaigns();

    const filteredCampaigns = allCampaigns.filter((campaign) => campaign.owner === address);

    return filteredCampaigns;
  }

  const donate = async (pId, amount) => {
    try {
      const data = await contract.call('donateToCampaign', [pId], { value: ethers.utils.parseEther(amount)});

      console.log("Donation réussie:", data);
      return { success: true, data };
    } catch (error) {
      console.error("Erreur lors de la donation:", error);

      // Analyser le type d'erreur
      let errorMessage = "Erreur lors de la donation";

      if (error.message?.includes("user rejected")) {
        errorMessage = "Transaction annulée par l'utilisateur";
      } else if (error.message?.includes("insufficient funds")) {
        errorMessage = "Fonds insuffisants (vérifiez votre solde ETH et les frais de gas)";
      } else if (error.message?.includes("network")) {
        errorMessage = "Erreur de connexion au réseau blockchain";
      }

      throw new Error(errorMessage);
    }
  }

  const getDonations = async (pId) => {
    try {
      const donations = await contract.call('getDonators', [pId]);
      const numberOfDonations = donations[0].length;

      const parsedDonations = [];

      for(let i = 0; i < numberOfDonations; i++) {
        parsedDonations.push({
          donator: donations[0][i],
          donation: ethers.utils.formatEther(donations[1][i].toString())
        })
      }

      return parsedDonations;
    } catch (error) {
      console.error("Erreur lors de la récupération des donations:", error);
      return [];
    }
  }


  return (
    <StateContext.Provider
      value={{
        address,
        contract,
        connect,
        createCampaign: publishCampaign,
        getCampaigns,
        getUserCampaigns,
        donate,
        getDonations,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        isDarkMode,
        setIsDarkMode
      }}
    >
      {children}
    </StateContext.Provider>
  )
}

export const useStateContext = () => useContext(StateContext);