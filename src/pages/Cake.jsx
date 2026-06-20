import { Link } from "react-router-dom";
function Cake() {
  return (
  <>
  <section className="max-w-6xl mx-auto py-10 px-6">

    <div className="grid md:grid-cols-2 gap-8">

        <img
        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
        className="w-full h-[300px] object-cover rounded"/>

        <img
        src="https://images.unsplash.com/photo-1621303837174-89787a7d4729"
        className="w-full h-[300px] object-cover rounded"/>

    </div>

</section>
<section className="max-w-6xl mx-auto px-6">

    <h1 className="text-6xl text-pink-500 font-light">
        The Cake Flavours
    </h1>

    <p className="text-gray-600 mt-4 max-w-2xl">
        Explore our curated selection of hand-rolled pastries,
        baked daily using traditional French methods and premium
        stone-ground flour.
    </p>

</section>


<section className="max-w-6xl mx-auto py-12 px-6">

<div className="grid md:grid-cols-4 gap-6">

  
    <div className="bg-white shadow">

        <img
        src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3"
        className="w-full h-60 object-cover"/>

        <div className="p-4">

            <h3 className="text-pink-500 text-lg">
                Chocolate Truffle
            </h3>

            <p className="text-gray-500 text-sm mt-2">
                Rich chocolate layers coated in smooth ganache.
            </p>

            <h4 className="text-pink-500 font-bold mt-3">
                ₹850
            </h4>
  <Link to="/product">
            <button
            onclick="addToCart()"
            className="w-full mt-4 bg-pink-500 text-white py-2 hover:bg-pink-600">
                Order Now
            </button>
</Link>
        </div>

    </div>

 
    <div className="bg-white shadow">

        <img
        src="https://images.unsplash.com/photo-1535141192574-5d4897c12636"
        className="w-full h-60 object-cover"/>

        <div className="p-4">

            <h3 className="text-pink-500 text-lg">
                Red Velvet
            </h3>

            <p className="text-gray-500 text-sm mt-2">
                Moist sponge with cream cheese frosting.
            </p>

            <h4 className="text-pink-500 font-bold mt-3">
                ₹850
            </h4>
  <Link to="/product">
            <button
            onclick="addToCart()"
            className="w-full mt-4 bg-pink-500 text-white py-2 hover:bg-pink-600">
                Order Now
            </button>
</Link>
        </div>

    </div>


    <div className="bg-white shadow">

        <img
        src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3"
        className="w-full h-60 object-cover"/>

        <div className="p-4">

            <h3 className="text-pink-500 text-lg">
                Black Forest
            </h3>

            <p className="text-gray-500 text-sm mt-2">
                Fresh cream and chocolate cake layers.
            </p>

            <h4 className="text-pink-500 font-bold mt-3">
                ₹850
            </h4>
  <Link to="/product">
            <button
            onclick="addToCart()"
            className="w-full mt-4 bg-pink-500 text-white py-2 hover:bg-pink-600">
                Order Now
            </button>
</Link>
        </div>

    </div>

    <div className="bg-white shadow">

        <img
        src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e"
        className="w-full h-60 object-cover"/>

        <div className="p-4">

            <h3 className="text-pink-500 text-lg">
                Pineapple
            </h3>

            <p className="text-gray-500 text-sm mt-2">
                Fresh pineapple cream delight.
            </p>

            <h4 className="text-pink-500 font-bold mt-3">
                ₹850
            </h4>
  <Link to="/product">
            <button
           
            className="w-full mt-4 bg-pink-500 text-white py-2 hover:bg-pink-600">
                Order Now
            </button>
</Link>
        </div>

    </div>

</div>

</section>

 <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

         
            <div className="flex gap-4 justify-center">
                <img
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
                    alt="Cake"
                    className="w-56 h-64 object-cover rounded-lg shadow-md"
                />

                <img
                    src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3"
                    alt="Cake"
                    className="w-56 h-64 object-cover rounded-lg shadow-md mt-6"
                />
            </div>

          
            <div>
                <span
                    className="inline-block bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full mb-4">
                    ✨ Special Events
                </span>

                <h2 className="text-4xl font-bold text-gray-800 leading-tight mb-6">
                    We accept birthday party & orders
                </h2>

                <p className="text-gray-500 mb-6">
                    Make your celebrations unforgettable with our exquisite
                    range of custom cakes. From intimate birthdays to grand
                    gatherings, we bring your sweet visions to life.
                </p>

                <ul className="space-y-3 mb-8">
                    <li class="flex items-center gap-3">
                        <span class="w-4 h-4 border border-pink-500 rounded-full"></span>
                        Customized Birthday Cakes
                    </li>

                    <li className="flex items-center gap-3">
                        <span className="w-4 h-4 border border-pink-500 rounded-full"></span>
                        Unique Themed Designs
                    </li>

                    <li className="flex items-center gap-3">
                        <span className="w-4 h-4 border border-pink-500 rounded-full"></span>
                        Bulk Party Orders & Dessert Tables
                    </li>
                </ul>
  <Link to="/product">
                <button
                   
                    className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-md transition">
                    Book Now
                </button>
                </Link>
            </div>

        </div>
    </section>


  </>
  );
}
export default Cake;