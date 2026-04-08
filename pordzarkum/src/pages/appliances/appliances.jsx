


export default function Appliances() {
  const appliances = [
  {
    id: 1,
    image: "appliance1.png",
    description: "Experience the power of the Bespoke AI 4-Door Flex™!",
    price: "$3699.00",
  },
  {
    id: 2,
    image: "appliance2.png",
    description: "Experience the power of the Bespoke AI 4-Door French Door !",
    price: "$3699.00",
  },
  {
    id: 3,
    image: "appliance3.png",
    description: "Experience the power of the Bespoke AI 3-Door French Door!",
    price: "$2999.00",
  },
  {
    id: 4,
    image: "appliance4.png",
    description: "Experience the power of the Bespoke AI 3-Door French Door!",
    price: "$2899.00",
  },
 {
    id: 5,
    image: "appliance5.png",
    description: "Experience the power of the Bespoke AI Side-by-Side!",
    price: "$1,999.00",
  },

];
  return (
    <div className="mobbox">
      <h1 className="mobileh1">Home Appliances</h1>
      <div className="mobile-container">
        {appliances.map((appliance) => (
          <div key={appliance.id} className="device-card">
            <img
              className="mobile-images"
              src={appliance.image}
              alt={appliance.description}
            />
            <p>{appliance.description}</p>
            <p className="prices">Price: {appliance.price}</p>
            <button className="buy">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
