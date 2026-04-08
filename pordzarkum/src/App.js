import Home from "./pages/home";
import Mobile from "./pages/mobile";
import Audio from "./pages/Audio/audio";
import TV from "./pages/TV & AV/tv";
import Appliances from "./pages/appliances/appliances";
import Computer from "./pages/Computer/computer";
import "./pages/home.css";
import "./pages/mobile.css";
import "./pages/Audio/audio.css";
import "./pages/TV & AV/tv.css";

import { Link, Route, Routes } from "react-router-dom";
function App() {
  return (
    <div className="home">
      
      <div className="header">
        
        <h1 className="h1">Samsung</h1>




         <Link className="mobilebut" to="/">
          Home
        </Link>
        <Link className="mobilebut" to="/mobile">
          Mobile
        </Link>
        <Link className="audiobut" to="/audio">
          Audio
        </Link>
        <Link className="tvbut" to="/tv">
          TV & AV
        </Link>
        <Link className="applbut" to="/appliances">
          Appliances
        </Link>
        <Link className="compbut" to="/computer">
          Computers & Monitors
        </Link>
        <Link className="wearbut" to="/wearables">
          Wearables
        </Link>
        <Link className="accessbut" to="/accessories">
          Accessories
        </Link>
       


        <input className="search" type="text" placeholder="Search..." />

      </div>
      <div>
        
        
         <Routes> 
          <Route path="/" element={<Home/>} />
    <Route path="/mobile" element={<Mobile/>} /> 
    <Route path="/audio" element={<Audio/>} />
    <Route path="/tv" element={<TV/>} />
    <Route path="/appliances" element={<Appliances/>} />
    <Route path="/computer" element={<Computer/>} />
   </Routes> 
      </div>
    </div>
  );
} 

   
   export default App;