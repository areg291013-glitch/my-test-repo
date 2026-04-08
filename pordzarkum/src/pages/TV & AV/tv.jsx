import "./tv.css"

export default function TV() {

    const tvDevices = [

{
    id: 1,
    image: "tv1.png",
        description: "Experience the power of the 85 Inch Class Mini LED M80H TV!",
        price: "$2499.99",
},

{
    id: 2,
    image: "tv2.jpg",
        description: "Experience the power of the 85 Inch Class Mini LED M70H TV!",
        price: "$1799.99",
},

{
    id: 3,
    image: "tv3.png",
        description: "Experience the power of the 85 Inch Class QN90B TV!",
        price: "$3499.99",
},

{
    id: 4,
    image: "av1.jpg",
        description: "Experience the power of the SolarCell Remote with Solar & USB-C Charging!",
        price: "$49.99",
},
{
    id: 5,
    image: "av2.png",
        description: "Experience the power of the 5m One Connect Cable for OLED TVs!",
        price: "$219.99",
},
{
    id: 6,
    image: "av3.png",
        description: "Experience the power of the Terrace Wall Mount for 85 Inch Outdoor TVs!",
        price: "$399.99",
},

{
    id: 7,
    image: "av4.png",
        description: "Experience the power of the Slim Fit TV Camera!",
        price: "$99.99",
},

{
    id: 8,
    image: "av5.png",
        description: "Experience the power of the 65 Inch Terrace Outdoor TV Dust Cover!",
        price: "$199.99",
},











    ]


return (
    <div className="mobbox">
      <h1 className="mobileh1">TV Devices & Accessories</h1>

      <div className="mobile-container">
        {tvDevices.map((device) => (
          <div key={device.id} className="device-card">
            <img
              className="mobile-images"
              src={device.image}
              alt={device.description}
            />
            <p className="dev-des">{device.description}</p>
            <p className="prices">Price: {device.price}</p>

          

            <button className="buy">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );



    }