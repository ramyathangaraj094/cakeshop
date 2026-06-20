function About() {
  return (
   <>
 <section className="max-w-6xl mx-auto px-6 py-16">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

  
    <div>
      <span
        className="inline-block bg-yellow-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full"
      >
        👑 Our Story
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 leading-tight">
        Crafting Sweet <br />
        Memories Since <br />
        2010
      </h2>

      <p className="text-gray-600 mt-6 leading-relaxed">
        What started as a small home kitchen experiment has blossomed
        into the city's most loved premium bakery. At Sweet Delights,
        we believe that every cake tells a story and every pastry holds
        a piece of magic.
      </p>

      <p className="text-gray-600 mt-4 leading-relaxed">
        Our founder, guided by a passion for authentic flavors and
        artistic presentation, built this bakery on one simple principle:
        never compromise on quality.
      </p>

      <button
        className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg transition duration-300"
      >
        Learn More
      </button>
    </div>

  
    <div>
      <img
        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
        alt="Bakery"
        className="w-full h-[350px] md:h-[450px] object-cover rounded-2xl shadow-xl"
      />
    </div>

  </div>
</section>
 
  <section className="bg-[#f3e7d7] py-16">
    <div className="max-w-6xl mx-auto px-6">

      <h2 className="text-4xl font-bold text-center text-gray-800">
        What We Stand For
      </h2>

      <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
        Our commitment to excellence goes beyond just baking.
        It's about delivering a truly premium, hygienic,
        and unforgettable experience.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-12">

       
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <div className="w-14 h-14 bg-pink-200 rounded-full flex items-center justify-center mx-auto text-2xl">
            ✨
          </div>

          <h3 className="font-semibold text-xl mt-5">
            Premium Ingredients
          </h3>

          <p className="text-gray-600 mt-3">
            We source only the finest chocolates, freshest fruits,
            and purest vanilla to ensure every bite is bursting
            with authentic flavor.
          </p>
        </div>

       
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <div className="w-14 h-14 bg-pink-200 rounded-full flex items-center justify-center mx-auto text-2xl">
            🛡️
          </div>

          <h3 className="font-semibold text-xl mt-5">
            Uncompromised Hygiene
          </h3>

          <p className="text-gray-600 mt-3">
            Baked in spotless, modern kitchens with rigorous
            safety and sanitation standards.
          </p>
        </div>

       
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <div className="w-14 h-14 bg-pink-200 rounded-full flex items-center justify-center mx-auto text-2xl">
            ❤️
          </div>

          <h3 className="font-semibold text-xl mt-5">
            Baked with Love
          </h3>

          <p className="text-gray-600 mt-3">
            Our team pours their heart into every recipe,
            ensuring each creation is as beautiful as it is delicious.
          </p>
        </div>

      </div>

    </div>
  </section>
 
  <section className="max-w-6xl mx-auto py-16 px-6">

    <h2 className="text-4xl font-bold text-center text-gray-800">
      Meet Our Master Bakers
    </h2>

    <p className="text-center text-gray-500 mt-3">
      The talented hands and creative minds behind your favorite sweet delights.
    </p>


    <div className="grid md:grid-cols-3 gap-10 mt-16">

    
      <div className="text-center">
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
          alt="Chef Isabella"
          className="w-32 h-32 rounded-full object-cover mx-auto"
        />

        <h3 claclassNamess="mt-5 text-xl font-semibold">
          Chef Isabella
        </h3>

        <p className="text-pink-400 text-sm">
          Head Pastry Chef
        </p>

        <p className="text-gray-500 text-sm mt-3">
          With 15 years of experience in French pastries,
          Isabella leads our team with visionary flavor combinations.
        </p>
      </div>

  
      <div class="text-center">
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300"
          alt="Rahul Sharma"
          className="w-32 h-32 rounded-full object-cover mx-auto"
        />

        <h3 className="mt-5 text-xl font-semibold">
          Rahul Sharma
        </h3>

        <p className="text-pink-400 text-sm">
          Master Chocolatier
        </p>

        <p className="text-gray-500 text-sm mt-3">
          A perfectionist at heart, Rahul ensures every truffle
          and brownie has the perfect rich, fudgy texture.
        </p>
      </div>

  
      <div className="text-center">
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300"
          alt="Mei Lin"
          className="w-32 h-32 rounded-full object-cover mx-auto"
        />

        <h3 className="mt-5 text-xl font-semibold">
          Mei Lin
        </h3>

        <p className="text-pink-400 text-sm">
          Lead Cake Decorator
        </p>

        <p className="text-gray-500 text-sm mt-3">
          Mei brings cakes to life with her incredible piping
          skills and eye for stunning modern aesthetic details.
        </p>
      </div>

    </div>

  </section>


  <section className="max-w-5xl mx-auto px-6 pb-20">

    <div className="bg-pink-200 rounded-xl p-12 text-center">

      <h2 className="text-4xl font-bold text-gray-800">
        Ready to taste the magic?
      </h2>

      <p className="text-gray-700 mt-4 max-w-xl mx-auto">
        Explore our menu of handcrafted cakes and delightful pastries.
        Freshly baked happiness is just a click away.
      </p>

      <button
        onclick="showMessage()"
        className="mt-8 bg-white px-8 py-3 rounded-md shadow hover:bg-gray-100 transition"
      >
        Explore Menu & Order
      </button>

      <p id="message" className="mt-4 text-gray-700 font-medium"></p>

    </div>

  </section>
  
   </>
  );
}
export default About;