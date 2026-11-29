import { useState } from "react"
import Home from './../public/Home';
import Profile from './../public/Profile';
import Cards from './../public/Cards';


function App() {

  const [flipped, setFlipped] = useState(true)

  const handleClick = () => {

    setFlipped(flip => {
      
      return !flip
      
    })



  }

  return (
    <div className="h-svh flex flex-col w-full bg-white p-[1.5vw] justify-between items-center perspective-[500vw] perspective-origin-center">

      <div className={`${flipped ? `rotate-y-180` : ``}  transition-all duration-750 transform-3d  mt-[10vw]`} onClick={handleClick}>

        <img src="/imgs/front.jpg" className="h-[150vw] rounded-[3vw] card drop-shadow[10vw]  " alt="" />
        <img src="/imgs/back.png" className="h-[150vw] rounded-[3vw] drop-shadow[10vw] rotate-y-180 origin-center -translate-y-full absolute -translate-z-px" alt="" />

      </div>

      <div className="bg-[#2b303c] flex text-white w-fit rounded-[4vw] text-[3vw] ">
        <div className="flex-col flex items-center justify-center p-[3vw] px-[11vw]">
          <Home />
          <p className=" font-[Roboto]">Home</p>
        </div>
        <div className="flex-col flex items-center justify-center p-[3vw] px-[11vw] bg-[#008e72] rounded-[4vw]">
          <Cards />
          <p className=" font-[Roboto]">Cards</p>
        </div>
        <div className="flex-col flex items-center justify-center p-[3vw] px-[11vw]">
          <Profile />
          <p className=" font-[Roboto]">Profile</p>
        </div>
      </div>
    </div>
  )
}

export default App
