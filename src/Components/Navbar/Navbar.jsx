import React from 'react';
import navImg from '../../assets/logo.png'
import Coin from '../../assets/Currency.png'

const Navbar = ({availableBalance}) => {
    return (
        <div className="navbar max-w-[1200px] mx-auto">
            <div className="flex-1">
                <a className=""><img className='w-[72px] h-[72px]' src={navImg} alt="" /></a>
            </div>
            <div className="flex items-center gap-[48px]">
                <div className='flex items-center gap-[48px]'>
                    <p>Home</p>
                    <p>Fixture</p>
                    <p>Teams</p>
                    <p>Schedules</p>
                </div>
                <div className="flex items-center gap-[5px] border-[1px] px-[20px] py-[16px] rounded-2xl">
                    <p><span>{availableBalance}</span> Coin </p>
                    <img src={Coin} alt="" />
                </div>

            </div>
        </div>
    );
};

export default Navbar;