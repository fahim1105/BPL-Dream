import React, { useState } from 'react';
import GroupImg from '../../../assets/Group.png'
import FlagImg from '../../../assets/Vector.png'
import { toast } from 'react-toastify';

const AvailablePlayer = ({ player, setAvailableBalance, availableBalance,purchasedPlayer,setPurchasedPlayer }) => {
    const { player_img, player_name, player_country, playing_role, rating, batting_style, bowling_style, price } = player

    const [isSelected, setIsSelected] = useState(false)
    const handelChoosePlayer = () => {
        setIsSelected(true)
    }
    return (
        <div className="card bg-base-100 w-96 shadow-sm p-4">
            <figure>
                <img className='rounded-2xl object-cover h-[240px] w-[375px]'
                    src={player_img}
                    alt="Shoes" />
            </figure>
            <div className="">
                <div className='flex gap-[16px] mt-[16px] mb-[16px]'>
                    <img src={GroupImg} alt="" />
                    <h2 className="card-title">{player_name}</h2>
                </div>

                <div className='flex justify-between pb-[16px] mb-[16px] border-b-1 border-[#00000096]'>
                    <div className='flex gap-[13px] items-center'>
                        <img src={FlagImg} alt="" />
                        <p>{player_country}</p>
                    </div>
                    <button className='rounded-xl px-[12px] py-[9px] bg-[#13131312]'>{playing_role}</button>
                </div>
                <div className='font-bold mt-[16px] mb-[16px] flex justify-between'>
                    <h2 > Rating</h2>
                    <h2>{rating}</h2>

                </div>
                <div className='flex justify-between mb-[16px]'>
                    <h2 className='font-bold '>{batting_style}</h2>
                    <h2 className='font-semibold text-[#13131379]'>{bowling_style}</h2>
                </div>
                <div className='flex items-center justify-between'>
                    <h2 className='font-bold'>Price:$<span>{price}</span></h2>

                    <button
                        disabled={isSelected}
                        onClick={() => {
                            if (availableBalance < price) {
                                toast("Not enough money 💸")
                                return
                            }
                            if(purchasedPlayer.length >= 6){
                                toast("6 Player Already Selected")
                            }
                            else {
                                handelChoosePlayer()
                                setAvailableBalance(availableBalance - price)
                                const newPurchasedPlayer = [...purchasedPlayer,player]
                                setPurchasedPlayer(newPurchasedPlayer)
                            }
                        }}
                        className={`${isSelected === true ? 'bg-[#13131323] text-[#13131349]' : 'border-1'} rounded-xl px-[12px] py-[9px]`}>{isSelected === true ? "Selected" : "Choose Player"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AvailablePlayer;