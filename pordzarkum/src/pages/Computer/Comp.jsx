import { useState } from "react";
import { MySelect } from "./computer";
import Item from "./Item";


function Comp(props){
              
    return  <div className="mobbox">
          <h1 className="mobileh1">Computers & Monitors Devices</h1>
    
          <div className="mobile-container">
            {props.devices.map((device) => {
    console.log(device.prices['128GB']);
    
               return <Item device={device} />
    })}
          </div>
        </div>
}
export default Comp