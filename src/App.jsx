import { ToastContainer } from 'react-toastify';
import { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import Navbar from './Components/Navbar/Navbar'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'
import Loader from './Components/Loader/Loader'
import Hero from './Components/Hero/Hero'
import Footer from './Components/Footer/Footer';
import FooterEnd from './Components/Footer/FooterEnd';

const fetchPlayers = fetch("/players.json")
  .then(response => response.json())

function App() {
  const [toggle, setToggle] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(900000)
  const [purchasedPlayer, setPurchasedPlayer] = useState([])
  // console.log(purchasedPlayer)

  const removePlayers = (cutPlayer) => {
    console.log(cutPlayer)
    const filteredData = purchasedPlayer.filter(singlePlayer => singlePlayer.player_name !== cutPlayer.player_name)
    setPurchasedPlayer(filteredData)
    setAvailableBalance(availableBalance + cutPlayer.price)
  }

  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <Hero></Hero>

      <div className='max-w-[1200px] mx-auto flex justify-between items-center mt-[88px] mb-[32px]'>
        <h2 className='font-bold text-[28px]'>{toggle === true ? "Available Players" : `Selected Player(${purchasedPlayer.length}/6)`}</h2>
        <div className='flex'>
          <button 
          onClick={() => setToggle(true)} 
          className={`text-[16px] px-[30px] py-[15px] ${toggle === true ? 'bg-[#E7FE29] font-bold' : ''} rounded-l-2xl border-1 border-r-[0] border-[#00000051]`}>
            Available</button>
          <button 
          onClick={() => setToggle(false)} 
          className={`text-[16px] px-[30px] py-[15px] ${toggle === false ? 'bg-[#E7FE29] font-bold' : ''} rounded-r-2xl border-1 border-l-[0] border-[#00000051]`}>
            Selected <span>({purchasedPlayer.length})</span></button>
        </div>
      </div>

      {
        toggle === true ?
          <Suspense fallback={<Loader></Loader>}>
            <AvailablePlayers
              setAvailableBalance={setAvailableBalance}
              availableBalance={availableBalance}
              fetchPlayers={fetchPlayers}
              purchasedPlayer={purchasedPlayer}
              setPurchasedPlayer={setPurchasedPlayer}></AvailablePlayers>
          </Suspense>
          : <SelectedPlayers
            purchasedPlayer={purchasedPlayer}
            removePlayers={removePlayers}
            setToggle={setToggle}
          ></SelectedPlayers>
      }
      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  )
}

export default App
