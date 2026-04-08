//  import { Link } from "react-router-dom";
import "./mobile.css";

function MySelect() {
  return (
    <select className="select">
      <option value="128gb">128GB</option>
      <option value="256gb">256GB</option>
      <option value="512gb">512GB</option>
      <option value="1tb">1TB</option>
    </select>
  );
}

export default function Mobile() {
  const devices = [
    {
      id: 1,
      description: "Experience the power of the s26 Ultra!",
      image: "mobile-s26ultra-3.png",
      loptions: [<MySelect />],
      price: "$1999",
    },
    {
      id: 2,
      description: "Experience the power of the s26 plus!",
      image: "s26-plus.png",
      loptions: [<MySelect />],
      price: "$1499",
    },

    {
      id: 3,
      description: "Experience the power of the s26!",
      image: "s26.png",
      loptions: [<MySelect />],
      price: "$1099",
    },

    {
      id: 4,
      description: "Experience the power of the s25 Ultra!",
      image: "s25-ultra.png",
      loptions: [<MySelect />],

      price: "$1899",
    },

    {
      id: 5,
      description: "Experience the power of the s25 Plus!",
      image: "s25-plus.png",
      loptions: [<MySelect />],
      price: "$1399",
    },

    {
      id: 6,
      description: "Experience the power of the s25!",
      image: "s25.png",
      loptions: [<MySelect />],
      price: "$1000",
    },

    {
      id: 7,
      description: "Experience the power of the Z Flip 7!",
      image: "z-flip-7.png",
      loptions: [<MySelect />],
      price: "$1099",
    },

    {
      id: 7,
      description: "Experience the power of the Z Fold 7!",
      image: "z-fold-7.png",
      loptions: [<MySelect />],
      price: "$1799",
    },

    // {
    //   id: 8,
    //   description: "Experience the power of the Z Flip 6!",
    //   image: "z-flip-6.png",
    //   loptions: [<MySelect />],
    //   price: "$1099",
    // },
  ];

  return (
    <div className="mobbox">
      <h1 className="mobileh1">Mobile Devices</h1>

      <div className="mobile-container">
        {devices.map((device) => (
          <div key={device.id} className="device-card">
            <img
              className="mobile-images"
              src={device.image}
              alt={device.description}
            />
            <p>{device.description}</p>
            <p className="prices">Price: {device.price}</p>

            {device.loptions.map((opt) => (
              <p key={opt}>{opt}</p>
            ))}

            <button className="buy">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
