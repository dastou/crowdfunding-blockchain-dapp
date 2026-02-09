import React, { useState, useEffect, useCallback } from 'react'

import { DisplayCampaigns } from '../components';
import { useStateContext } from '../context'

const Profile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);

  const { contract, getUserCampaigns, searchQuery, sortBy } = useStateContext();

  const fetchCampaigns = useCallback(async () => {
    setIsLoading(true);
    const data = await getUserCampaigns();
    setCampaigns(data);
    setIsLoading(false);
  }, [getUserCampaigns]);

  useEffect(() => {
    if(contract) fetchCampaigns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract]);

  // Filtrer et trier les campagnes
  useEffect(() => {
    let result = [...campaigns];

    // Recherche par titre ou description
    if (searchQuery) {
      result = result.filter(campaign =>
        campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        campaign.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Tri
    if (sortBy === 'date') {
      result.sort((a, b) => b.deadline - a.deadline);
    } else if (sortBy === 'amount') {
      result.sort((a, b) => parseFloat(b.amountCollected) - parseFloat(a.amountCollected));
    } else if (sortBy === 'popularity') {
      result.sort((a, b) => parseFloat(b.amountCollected) - parseFloat(a.amountCollected));
    }

    setFilteredCampaigns(result);
  }, [campaigns, searchQuery, sortBy]);

  return (
    <DisplayCampaigns
      title="Mes campagnes"
      isLoading={isLoading}
      campaigns={filteredCampaigns}
    />
  )
}

export default Profile