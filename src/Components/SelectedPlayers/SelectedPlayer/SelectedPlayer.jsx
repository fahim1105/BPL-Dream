import React from 'react';
import BinImg from '../../../assets/Vector (1).png'

const SelectedPlayer = ({ player, removePlayers }) => {
    // const handelRemove = () => {
    //     const filteredData = purchasedPlayer.filter(singlePlayer => singlePlayer.player_name !== player.player_name)
    //     setPurchasedPlayer(filteredData)
    // }
    const handelRemove = () => {
        removePlayers(player)
    }
    return (
        <div className='max-w-[1200px] mx-auto '>
            <div className='flex justify-between items-center border-1 border-[#13131379] rounded-2xl p-[24px] mb-[24px]'>
                <div className='flex items-center gap-[24px]'>
                    <img className='h-[80px] w-[80px] object-cover rounded-2xl' src={player.player_img} alt="" />
                    <div className='flex flex-col'>
                        <h3 className='font-semibold text-[24px]'>{player.player_name}</h3>
                        <p className='text-[16px] text-[#13131379]'>{player.batting_style}</p>
                    </div>
                </div>
                <div onClick={handelRemove}>
                    <img src={BinImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default SelectedPlayer;