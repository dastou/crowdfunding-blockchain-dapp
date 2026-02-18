import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

import { useStateContext } from '../context';
import { CustomButton } from './';
import { logo, menu, search, thirdweb } from '../assets';
import { navlinks } from '../constants';

const Navbar = () => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState('dashboard');
  const [toggleDrawer, setToggleDrawer] = useState(false);
  const { connect, address, searchQuery, setSearchQuery } = useStateContext();

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex md:flex-row flex-col-reverse justify-between mb-[35px] gap-6">
      <form onSubmit={handleSearch} className="lg:flex-1 flex flex-row max-w-[458px] py-2 pl-4 pr-2 h-[48px] bg-[#0f0f12] border border-[#1e1e23] rounded-lg focus-within:border-[#6366f1]/40 transition-colors duration-200">
        <input
          type="text"
          placeholder="Rechercher des campagnes"
          className="flex w-full font-epilogue font-normal text-[14px] placeholder:text-[#52525b] text-[#ededed] bg-transparent outline-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button type="submit" className="w-[64px] h-full rounded-md bg-[#6366f1] hover:bg-[#5558e6] transition-colors duration-150 flex justify-center items-center cursor-pointer">
          <img src={search} alt="search" className="w-[15px] h-[15px] object-contain"/>
        </button>
      </form>

      <div className="sm:flex hidden flex-row justify-end gap-4">
        <CustomButton
          btnType="button"
          title={address ? 'Créer une campagne' : 'Connexion'}
          styles="bg-[#6366f1]"
          handleClick={() => {
            if(address) navigate('/create-campaign')
            else connect()
          }}
        />

        <Link to="/profile">
          <div className="w-[48px] h-[48px] rounded-full bg-[#141418] border border-[#1e1e23] flex justify-center items-center cursor-pointer hover:border-[#2a2a32] transition-colors duration-150">
            <img src={thirdweb} alt="user" className="w-[60%] h-[60%] object-contain" />
          </div>
        </Link>
      </div>

      {/* Navigation petit écran */}
      <div className="sm:hidden flex justify-between items-center relative">
        <div className="w-[40px] h-[40px] rounded-lg bg-[#141418] border border-[#1e1e23] flex justify-center items-center cursor-pointer">
          <img src={logo} alt="user" className="w-[60%] h-[60%] object-contain" />
        </div>

        <img
          src={menu}
          alt="menu"
          className="w-[34px] h-[34px] object-contain cursor-pointer opacity-60 hover:opacity-100 transition-opacity duration-150"
          onClick={() => setToggleDrawer((prev) => !prev)}
        />

        <div className={`absolute top-[60px] right-0 left-0 bg-[#0f0f12] border border-[#1e1e23] rounded-lg z-10 py-4 ${!toggleDrawer ? '-translate-y-[100vh]' : 'translate-y-0'} transition-all duration-500`}>
          <ul className="mb-4">
            {navlinks.map((link) => (
              <li
                key={link.name}
                className={`flex p-4 ${isActive === link.name && 'bg-[#141418]'} hover:bg-[#141418] transition-colors duration-150`}
                onClick={() => {
                  setIsActive(link.name);
                  setToggleDrawer(false);
                  navigate(link.link);
                }}
              >
                <img
                  src={link.imgUrl}
                  alt={link.name}
                  className={`w-[24px] h-[24px] object-contain ${isActive === link.name ? 'opacity-100' : 'opacity-40'}`}
                />
                <p className={`ml-[20px] font-epilogue font-semibold text-[14px] ${isActive === link.name ? 'text-[#ededed]' : 'text-[#71717a]'}`}>
                  {link.name}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex mx-4">
            <CustomButton
              btnType="button"
              title={address ? 'Créer une campagne' : 'Connexion'}
              styles="bg-[#6366f1]"
              handleClick={() => {
                if(address) navigate('/create-campaign')
                else connect();
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
