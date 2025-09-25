import React from 'react';
import SelectedPlayer from './SelectedPlayer/SelectedPlayer';

const SelectedPlayers = ({ purchasedPlayer, removePlayers,setToggle }) => {
    return (
        <div className='max-w-[1200px] mx-auto'>
            {
                purchasedPlayer.map((player, index) =>
                    <SelectedPlayer
                        key={index}
                        player={player}
                        removePlayers={removePlayers}></SelectedPlayer>)
            }
            <button onClick={()=> setToggle(true)} className='px-[20px] py-[14px] rounded-2xl bg-[#E7FE29] border-2 border-[#fb5555]'>Add More Player</button>

        </div>
    );
};

export default SelectedPlayers;