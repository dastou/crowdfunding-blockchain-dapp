import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { logo } from '../assets';
import { navlinks } from '../constants';
import { useStateContext } from '../context';

const Icon = ({ styles, name, imgUrl, isActive, disabled, handleClick }) => (
  <div
    className={`w-[44px] h-[44px] rounded-lg flex justify-center items-center transition-colors duration-150 ${
      isActive && isActive === name
        ? 'bg-[#6366f1]/10'
        : 'hover:bg-[#1a1a1f]'
    } ${!disabled && 'cursor-pointer'} ${styles}`}
    onClick={handleClick}
  >
    <img
      src={imgUrl}
      alt="fund_logo"
      className={`w-1/2 h-1/2 transition-all duration-150 ${
        isActive && isActive === name
          ? 'opacity-100 brightness-110 hue-rotate-[200deg] saturate-150'
          : 'opacity-40 grayscale hover:opacity-60'
      }`}
    />
  </div>
);

const Sidebar = () => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState('dashboard');
  const { disconnect, address } = useStateContext();

  const handleLogout = async () => {
    if (!address) {
      toast.error('Aucun wallet connecté');
      return;
    }
    try {
      await disconnect();
      toast.success('Wallet déconnecté avec succès');
      navigate('/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      toast.error('Erreur lors de la déconnexion');
    }
  };

  return (
    <div className="flex justify-between items-center flex-col sticky top-5 h-[93vh]">
      <Link to="/">
        <div className="w-[48px] h-[48px] rounded-xl bg-[#141418] border border-[#1e1e23] flex justify-center items-center">
          <img src={logo} alt="logo" className="w-[60%] h-[60%] object-contain brightness-110 hue-rotate-[200deg] saturate-150" />
        </div>
      </Link>

      <div className="flex-1 flex flex-col justify-between items-center border-r border-[#1e1e23] w-[76px] py-4 mt-12">
        <div className="flex flex-col justify-center items-center gap-2">
          {navlinks.map((link) => (
            <Icon
              key={link.name}
              {...link}
              isActive={isActive}
              handleClick={() => {
                if (link.name === 'logout') {
                  handleLogout();
                  return;
                }
                if (!link.disabled) {
                  setIsActive(link.name);
                  navigate(link.link);
                }
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
