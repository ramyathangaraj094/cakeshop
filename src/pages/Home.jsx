import { Link } from "react-router-dom";
function Home() {
  return (
 <>
 
 <section className="max-w-6xl mx-auto mt-10 bg-pink-100 p-8 rounded-lg">
    <div className="grid md:grid-cols-2 gap-10 items-center">

        <div>
            <p className="text-yellow-700 text-sm mb-3">
                ✨ Premium Bakery
            </p>

            <h2 className="text-5xl font-bold mb-4">
                Freshly Baked Happiness Delivered to Your Door
            </h2>

            <p className="text-gray-600 mb-6">
                Experience the finest cakes and pastries crafted with
                love and premium ingredients.
            </p>
            <Link to="/product">
            <button
                className="bg-pink-500 text-white px-6 py-3 rounded">
                Order Now
            </button>
            </Link>
        </div>

        <div className="relative">
            <div
                className="absolute -top-4 left-4 bg-pink-500 text-white px-4 py-2 h-12 rounded-lg font-bold">
                Christmas Offer 25%
            </div>

            <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
                className="rounded-lg w-full h-96 object-cover "/>
        </div>

    </div>
</section>

<section className="max-w-6xl mx-auto py-16">
    <h2 className="text-3xl font-bold text-center mb-10">
        Our Signature Flavours
    </h2>

    <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white rounded shadow p-3">
            <img
                src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3"
                className="h-48 w-full object-cover rounded zoom-animation"/>

            <h3 className="font-bold mt-3">Chocolate Truffle</h3>
            <p className="text-gray-500 text-sm">
                Rich chocolate layers
            </p>

            <p className="text-pink-500 font-bold mt-2">₹850</p>
 <Link to="/product">
            <button onclick="addCart()"
                className="bg-pink-500 text-white w-full py-2 mt-3 rounded zoom-animation">
                ADD TO CART
            </button>
            </Link>
        </div>

        <div className="bg-white rounded shadow p-3">
            <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
                className="h-48 w-full object-cover rounded zoom-animation"/>

            <h3 className="font-bold mt-3">Red Velvet</h3>
            <p className="text-gray-500 text-sm">
                Smooth cream cheese frosting
            </p>

            <p className="text-pink-500 font-bold mt-2">₹850</p>
 <Link to="/product">
            <button onclick="addCart()"
                className="bg-pink-500 text-white w-full py-2 mt-3 rounded">
                ADD TO CART
            </button>
            </Link>
        </div>

        <div className="bg-white rounded shadow p-3">
            <img
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187"
                className="h-48 w-full object-cover rounded zoom-animation"/>

            <h3 className="font-bold mt-3">Black Forest</h3>
            <p className="text-gray-500 text-sm">
                Cherry and chocolate
            </p>

            <p className="text-pink-500 font-bold mt-2">₹850</p>
 <Link to="/product">
            <button onclick="addCart()"
                className="bg-pink-500 text-white w-full py-2 mt-3 rounded">
                ADD TO CART
            </button>
            </Link>
        </div>

        <div className="bg-white rounded shadow p-3">
            <img
                src="https://images.unsplash.com/photo-1621303837174-89787a7d4729"
                className="h-48 w-full object-cover rounded zoom-animation"/>

            <h3 className="font-bold mt-3">Pineapple</h3>
            <p className="text-gray-500 text-sm">
                Fresh pineapple flavor
            </p>

            <p className="text-pink-500 font-bold mt-2">₹850</p>
 <Link to="/product">
            <button onclick="addCart()"
                className="bg-pink-500 text-white w-full py-2 mt-3 rounded">
                ADD TO CART
            </button>
            </Link>
        </div>

    </div>
</section>
          
<section className="max-w-6xl mx-auto pb-16">
    <h2 className="text-3xl font-bold text-center mb-10">
        Delightful Pastries
    </h2>

    <div className="grid md:grid-cols-4 gap-6">

        <img src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d"
            className="rounded h-48 object-cover w-full zoom-animation"/>

        <img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
            className="rounded h-48 object-cover w-full zoom-animation"/>

        <img src="https://images.unsplash.com/photo-1533134242443-d4fd215305ad"
            className="rounded h-48 object-cover w-full zoom-animation"/>

        <img src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d"
            className="rounded h-48 object-cover w-full zoom-animation"/>

    </div>
</section>

<section className="bg-yellow-50 py-16">
    <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center">
            Behind the Scenes
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-10">
            Made in a clean and hygienic kitchen.
        </p>

        <div className="grid md:grid-cols-3 gap-10 text-center">

            <div>
                <img src="https://images.unsplash.com/photo-1556911220-bff31c812dba"
                    className="w-40 h-40 rounded-full mx-auto object-cover zoom-animation"/>
                <h3 className="mt-3 font-semibold">Baking with Care</h3>
            </div>

            <div>
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                    className="w-40 h-40 rounded-full mx-auto object-cover zoom-animation"/>
                <h3 className="mt-3 font-semibold">Artistic Decoration</h3>
            </div>

            <div>
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
                    className="w-40 h-40 rounded-full mx-auto object-cover zoom-animation"/>
                <h3 className="mt-3 font-semibold">Safe Packaging</h3>
            </div>

        </div>

    </div>
</section>
<section className="max-w-5xl mx-auto my-16 bg-pink-200 p-10 rounded">
    <div className="flex justify-between items-center">

        <div>
            <h2 className="text-3xl font-bold mb-4">
                Freshness Delivered Quickly
            </h2>

            <ul className="space-y-2">
                <li>✔ Fast delivery within 60 minutes</li>
                <li>✔ Safe packaging</li>
                <li>✔ Live order tracking</li>
            </ul>
        </div>

        <i className="fa-solid fa-motorcycle text-7xl"></i>

    </div>
</section>


<section className="max-w-7xl mx-auto py-12 px-6">
    <h2 className="text-5xl font-semibold text-center text-gray-800 mb-12">
      What Our Customers Say
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

    
      <div className="bg-white rounded-lg border p-6 shadow-sm hover:shadow-lg transition">
        <div className="text-yellow-400 text-xl mb-4">
          ★★★★★
        </div>

        <p className="text-gray-500 leading-7 mb-8">
          "The best chocolate truffle I have ever had! The delivery was
          perfectly on time and the packaging kept the cake completely
          intact. Highly recommend!"
        </p>

        <div className="flex items-center gap-4">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt=""
            className="w-12 h-12 rounded-full object-cover zoom-animation"
          />

          <div>
            <h4 className="font-semibold text-gray-800">
              Sarah Jenkins
            </h4>
            <p className="text-sm text-gray-400">
              Verified Buyer
            </p>
          </div>
        </div>
      </div>

   
      <div className="bg-white rounded-lg border p-6 shadow-sm hover:shadow-lg transition">
        <div className="text-yellow-400 text-xl mb-4">
          ★★★★★
        </div>

        <p className="text-gray-500 leading-7 mb-8">
          "We ordered a custom themed cake for my daughter's birthday.
          It looked absolutely stunning and tasted heavenly. Thank you
          for making her day special."
        </p>

        <div className="flex items-center gap-4">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt=""
            className="w-12 h-12 rounded-full object-cover zoom-animation"
          />

          <div>
            <h4 className="font-semibold text-gray-800">
              Michael Roberts
            </h4>
            <p className="text-sm text-gray-400">
              Event Booking
            </p>
          </div>
        </div>
      </div>

  
      <div className="bg-white rounded-lg border p-6 shadow-sm hover:shadow-lg transition">
        <div className="text-yellow-400 text-xl mb-4">
          ★★★★★
        </div>

        <p className="text-gray-500 leading-7 mb-8">
          "Their macarons are to die for! So fresh and the perfect
          texture. The hygiene and quality standards they maintain are
          truly impressive."
        </p>

        <div className="flex items-center gap-4">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            alt=""
            className="w-12 h-12 rounded-full object-cover zoom-animation"
          />

          <div>
            <h4 className="font-semibold text-gray-800">
              Emily Chen
            </h4>
            <p className="text-sm text-gray-400">
              Verified Buyer
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
</>
  );
}
export default Home;