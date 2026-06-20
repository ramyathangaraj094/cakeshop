import { Link } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <nav className="bg-white shadow px-10 py-4 flex justify-between items-center">
     <h1 className="text-pink-500 font-bold text-xl">
        <i className="fa-solid fa-cake-candles"></i> Sweet Delights
    </h1>
     <ul className="flex gap-8 font-semibold">
        <li><Link to="/"> Home </Link></li>
        <li><Link to="/cake"> Cake </Link></li>
        <li><Link to="/product"> Pastries </Link></li>
        <li><Link to="/about"> About </Link></li>
  </ul>

  <button className="relative">
        <i className="fa-solid fa-cart-shopping text-xl"></i>
        <span id="cartCount"
            className="absolute -top-2 -right-2 bg-pink-500 text-white rounded">
           <Link to="/cart"> 
       ({cart.length})
      </Link>
        </span>
    </button>
       </nav>
    
  );
}

export default Navbar;