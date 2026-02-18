import React, { useState } from 'react';

import { tagType, thirdweb } from '../assets';
import { daysLeft, formatEther } from '../utils';

const categoryKeywords = {
  'Santé': ['santé', 'santé', 'médical', 'médecin', 'hôpital', 'clinique', 'soin', 'maladie', 'health', 'medical'],
  'Eau': ['eau', 'puits', 'forage', 'hydraulique', 'water', 'assainissement', 'potable'],
  'Énergie': ['énergie', 'solaire', 'panneau', 'électricité', 'energy', 'solar', 'électrique'],
  'Éducation': ['éducation', 'école', 'bibliothèque', 'livre', 'formation', 'étudiant', 'education', 'school', 'library'],
  'Agriculture': ['agriculture', 'ferme', 'récolte', 'semence', 'cultivat', 'maraîch', 'farm', 'agricole', 'jardin'],
  'Environnement': ['environnement', 'reforestation', 'arbre', 'écologie', 'recyclage', 'déchet', 'climat', 'forest', 'vert', 'durable'],
  'Sport': ['sport', 'terrain', 'football', 'basket', 'athlé', 'stade', 'gymnase', 'équipement sportif'],
  'Artisanat': ['couture', 'artisan', 'atelier', 'textile', 'tissu', 'métier', 'craft', 'broderie'],
  'Technologie': ['technologie', 'numérique', 'digital', 'internet', 'tech', 'innovation', 'informatique'],
  'Communauté': ['communauté', 'village', 'quartier', 'social', 'solidarité', 'community'],
};

const detectCategory = (title, description) => {
  const text = `${title} ${description}`.toLowerCase();
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(kw => text.includes(kw))) return category;
  }
  return 'Projet';
};

const FundCard = ({ owner, title, description, target, deadline, amountCollected, image, handleClick }) => {
  const remainingDays = daysLeft(deadline);
  const isExpired = remainingDays <= 0;
  const [imageError, setImageError] = useState(false);
  const category = detectCategory(title, description);

  return (
    <div
      className="sm:w-[288px] w-full rounded-xl bg-[#0f0f12] border border-[#1e1e23] cursor-pointer hover:border-[#2a2a32] transition-colors duration-200 relative"
      onClick={handleClick}
    >
      {!imageError ? (
        <img
          src={image}
          alt="fund"
          className="w-full h-[158px] object-cover rounded-t-xl"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-[158px] bg-[#141418] rounded-t-xl flex items-center justify-center">
          <p className="font-epilogue font-medium text-[13px] text-[#52525b]">Image non disponible</p>
        </div>
      )}

      {isExpired && (
        <div className="absolute top-3 right-3 bg-[#ef4444] px-2.5 py-1 rounded-md">
          <p className="font-epilogue font-semibold text-[10px] text-white uppercase tracking-wide">Expirée</p>
        </div>
      )}

      <div className="flex flex-col p-4">
        <div className="flex flex-row items-center mb-[18px]">
          <img src={tagType} alt="tag" className="w-[17px] h-[17px] object-contain opacity-50"/>
          <p className="ml-[12px] mt-[2px] font-epilogue font-medium text-[12px] text-[#71717a]">{category}</p>
        </div>

        <div className="block">
          <h3 className="font-epilogue font-semibold text-[16px] text-[#ededed] text-left leading-[26px] truncate">{title}</h3>
          <p className="mt-[5px] font-epilogue font-normal text-[#71717a] text-left leading-[18px] truncate">{description}</p>
        </div>

        <div className="flex justify-between flex-wrap mt-[15px] gap-2">
          <div className="flex flex-col">
            <h4 className="font-epilogue font-semibold text-[14px] leading-[22px] text-[#22c55e]">{formatEther(amountCollected)} ETH</h4>
            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-[#71717a] sm:max-w-[120px] truncate">Collecté sur {formatEther(target)} ETH</p>
          </div>
          <div className="flex flex-col">
            <h4 className={`font-epilogue font-semibold text-[14px] leading-[22px] ${isExpired ? 'text-[#ef4444]' : 'text-[#a1a1aa]'}`}>
              {isExpired ? '0' : remainingDays}
            </h4>
            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-[#71717a] sm:max-w-[120px] truncate">
              {isExpired ? 'Terminée' : 'Jours restants'}
            </p>
          </div>
        </div>

        <div className="flex items-center mt-[20px] gap-[12px]">
          <div className="w-[30px] h-[30px] rounded-full flex justify-center items-center bg-[#141418]">
            <img src={thirdweb} alt="user" className="w-1/2 h-1/2 object-contain"/>
          </div>
          <p className="flex-1 font-epilogue font-normal text-[12px] text-[#71717a] truncate">par <span className="text-[#a1a1aa]">{owner}</span></p>
        </div>
      </div>
    </div>
  )
}

export default FundCard
