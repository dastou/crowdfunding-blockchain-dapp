import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';

import { useStateContext } from '../context';
import { CustomButton, FormField, Loader } from '../components';
import { money } from '../assets';
import { checkIfImage } from '../utils';

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { createCampaign, address } = useStateContext();
  const [form, setForm] = useState({
    name: '',
    title: '',
    description: '',
    target: '', 
    deadline: '',
    image: ''
  });

  const handleFormFieldChange = (fieldName, e) => {
    setForm({ ...form, [fieldName]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation 1 : Vérifier que le wallet est connecté
    if(!address) {
      toast.error('Veuillez connecter votre wallet pour créer une campagne');
      return;
    }

    // Validation 2 : Vérifier que tous les champs sont remplis
    if(!form.name || !form.title || !form.description || !form.target || !form.deadline || !form.image) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Validation 3 : Vérifier que le montant est valide
    if(isNaN(form.target) || parseFloat(form.target) <= 0) {
      toast.error('Veuillez entrer un objectif valide supérieur à 0 ETH');
      return;
    }

    // Validation 4 : Vérifier que la date de fin est dans le futur
    const selectedDate = new Date(form.deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if(selectedDate <= today) {
      toast.error('La date de fin doit être dans le futur');
      return;
    }

    checkIfImage(form.image, async (exists) => {
      if(exists) {
        setIsLoading(true);
        try {
          await createCampaign({ ...form, target: ethers.utils.parseUnits(form.target, 18)});
          toast.success('Campagne créée avec succès !');
          navigate('/');
        } catch (error) {
          console.error('Erreur lors de la création:', error);
          toast.error(error.message || 'Erreur lors de la création de la campagne. Veuillez réessayer.');
        } finally {
          setIsLoading(false);
        }
      } else {
        toast.error('Veuillez fournir une URL d\'image valide');
        setForm({ ...form, image: '' });
      }
    })
  }

  return (
    <div className="bg-[#1c1c24] flex justify-center items-center flex-col rounded-[10px] sm:p-10 p-4">
      {isLoading && <Loader />}
      <div className="flex justify-center items-center p-[16px] sm:min-w-[380px] bg-[#3a3a43] rounded-[10px]">
        <h1 className="font-epilogue font-bold sm:text-[25px] text-[18px] leading-[38px] text-white">Lancer une campagne</h1>
      </div>

      <form onSubmit={handleSubmit} className="w-full mt-[65px] flex flex-col gap-[30px]">
        <div className="flex flex-wrap gap-[40px]">
          <FormField 
            labelName="Votre nom *"
            placeholder="Jean Dupont"
            inputType="text"
            value={form.name}
            handleChange={(e) => handleFormFieldChange('name', e)}
          />
          <FormField 
            labelName="Titre de la campagne *"
            placeholder="Écrivez un titre"
            inputType="text"
            value={form.title}
            handleChange={(e) => handleFormFieldChange('title', e)}
          />
        </div>

        <FormField 
            labelName="Description *"
            placeholder="Racontez votre histoire"
            isTextArea
            value={form.description}
            handleChange={(e) => handleFormFieldChange('description', e)}
          />

        <div className="w-full flex justify-start items-center p-4 bg-[#8c6dfd] h-[120px] rounded-[10px]">
          <img src={money} alt="money" className="w-[40px] h-[40px] object-contain"/>
          <h4 className="font-epilogue font-bold text-[25px] text-white ml-[20px]">Vous recevrez 100% du montant collecté</h4>
        </div>

        <div className="flex flex-wrap gap-[40px]">
          <FormField 
            labelName="Objectif *"
            placeholder="ETH 0.50"
            inputType="text"
            value={form.target}
            handleChange={(e) => handleFormFieldChange('target', e)}
          />
          <FormField 
            labelName="Date de fin *"
            placeholder="Date de fin"
            inputType="date"
            value={form.deadline}
            handleChange={(e) => handleFormFieldChange('deadline', e)}
          />
        </div>

        <FormField 
            labelName="Image de la campagne *"
            placeholder="Collez l'URL de l'image de votre campagne"
            inputType="url"
            value={form.image}
            handleChange={(e) => handleFormFieldChange('image', e)}
          />

          <div className="flex justify-center items-center mt-[40px]">
            <CustomButton 
              btnType="submit"
              title="Soumettre la campagne"
              styles="bg-[#1dc071]"
            />
          </div>
      </form>
    </div>
  )
}

export default CreateCampaign