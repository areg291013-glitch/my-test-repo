import "./audio.css";






export default function Audio() {

const audioDevices = [

    {
        id: 1,
        image: "buds-4pro.png",
        description: "Experience the power of the Galaxy Buds4 Pro!",
        price: "$249.99",
    },

{
    id: 2,
    image: "buds-4.png",
        description: "Experience the power of the Galaxy Buds4!",
        price: "$179.99",
},

{
    id: 3,
    image: "buds-3pro.png",
        description: "Experience the power of the Galaxy Buds3 Pro!",
        price: "$149.99",
},

{
    id: 5,
    image: "buds3-pro-white.png",
        description: "Experience the power of the Galaxy Buds3 Pro!",
        price: "$149.99",
},
{
    id: 4,
    image: "buds-3fe.png",
        description: "Experience the power of the Galaxy Buds3 Fe!",
        price: "$129.99",
},





]


return (
    <div className="mobbox">
      <h1 className="mobileh1">Audio Devices</h1>

      <div className="mobile-container">
        {audioDevices.map((device) => (
          <div key={device.id} className="device-card">
            <img
              className="mobile-images"
              src={device.image}
              alt={device.description}
            />
            <p>{device.description}</p>
            <p className="prices">Price: {device.price}</p>

          

            <button className="buy">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );


}
