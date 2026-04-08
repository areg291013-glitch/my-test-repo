import { useState } from "react";
import { MySelect } from "./computer";

export default function Item(props){

let [storage, setStorage] = useState("128GB");

    return <div key={props.device.id} className="device-card">
                <img
                  className="mobile-images"
                  src={props.device.image}
                  alt={props.device.description}
                />
                <p>{props.device.description}</p>
                <p className="prices">Price: {props.device.prices[storage]}</p>
    
                {/* {device.loptions.map((opt) => (
                  <p key={opt}>{opt}</p>
                ))} */}
    
                    <MySelect onClick={
                        (e)=>{
                            setStorage(e.target.value);
                            console.log(e.target.value);
                            console.log(props.device.prices[storage]);
                            
                        }
                    } />
    
                <button className="buy">Buy Now</button>
              </div>
}