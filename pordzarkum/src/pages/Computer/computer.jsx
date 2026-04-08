import { useState } from "react";
import Comp from "./Comp";

export function MySelect(props) {
  return (
    <select onClick={props.onClick} className="select">
      <option value="128GB">128GB</option>
      <option value="256GB">256GB</option>
      <option value="512GB">512GB</option>
      <option value="1TB">1TB</option>
    </select>
  );
}

export default function Computer() {
  const devices = [
    {
      id: 1,
      description: "Experience the power of the Galaxy Book6 Ultra (16GB'32GB) a Capilot+ PC!", 
      image: "computer1.png",
      loptions: [<MySelect />],
      prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },
    {
      id: 2,
      description: "Galaxy Book5 Pro (16',16GB), a Copilot+ PC", 
      image: "computer2.png",
      loptions: [<MySelect />],
       prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },

    {
      id: 3,
      description: "",
      image: "",
      loptions: [<MySelect />],
         prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },

    {
      id: 4,
      description: "",
      image: "",
      loptions: [<MySelect />],

         prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },

    {
      id: 5,
      description: "",
      image: "",
      loptions: [<MySelect />],
      prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },

    {
      id: 6,
      description: "",
      image: "",
      loptions: [<MySelect />],
       prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },

    {
      id: 7,
      description: "",
      image: "",
      loptions: [<MySelect />],
         prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
    },

    {
      id: 8,
      description: "",
      image: "",
      loptions: [<MySelect />],
         prices: {
        "128GB": "$1,449.99",
        "256GB": "$1,649.99",
        "512GB": "$1,849.99",
        "1TB": "$2,049.99",
      },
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
   <Comp devices={devices} />
  );
}




