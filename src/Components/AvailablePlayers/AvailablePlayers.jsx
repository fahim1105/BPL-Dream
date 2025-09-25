import React, { use } from 'react';
import GroupImg from '../../assets/Group.png'
import FlagImg from '../../assets/Vector.png'
import AvailablePlayer from './AvailablePlayer/AvailablePlayer';

const AvailablePlayers = ({ fetchPlayers, setAvailableBalance, availableBalance, setSelectedCount, selectedCount, purchasedPlayer, setPurchasedPlayer }) => {
    const players = use(fetchPlayers)
    // console.log(players)
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-3 gap-[24px]'>

            {
                players.map((player, index) => <AvailablePlayer
                    key={index}
                    player={player}
                    setAvailableBalance={setAvailableBalance}
                    availableBalance={availableBalance}
                    setSelectedCount={setSelectedCount}
                    selectedCount={selectedCount}
                    purchasedPlayer={purchasedPlayer}
                    setPurchasedPlayer={setPurchasedPlayer}></AvailablePlayer>)
            }

        </div>
    );
};

export default AvailablePlayers;