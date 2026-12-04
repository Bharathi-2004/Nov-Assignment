import tshirt from '../assets/Tshirt.png';
import Hdphone from '../assets/Headphones.png';
import bottle from '../assets/Bottle.png';
import Cardstyle from './Cardstyle';

function Shoppingdata(){
    let data = [
        {
            image : tshirt,
            name : "Premium Polo T-Shirt",
            price : "₹299",
            rate : "★ ★ ★ ★ ☆",
            button : "🛒 Add to Cart"

        },
         {
            image : Hdphone,
            name : "Wireless Headphones",
            price : "999",
            rate : "★ ★ ★ ★ ☆",
            button : "🛒 Add to Cart"

        },
        {
            image : bottle,
            name : "Premium Water Bottle",
            price : "299",
            rate : "★ ★ ★ ★ ☆",
            button : "🛒 Add to Cart"

        }
    ]

     let totaldata = data.map((display) => (
        <Cardstyle
            key={display.name}
            image={display.image}
            name={display.name}
            price={display.price}
            rate={display.rate}
            button={display.button}
        />
    ));
        
    return(
        <>
        {totaldata}
        </>
    )
}
export default Shoppingdata;