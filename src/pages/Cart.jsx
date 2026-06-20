import { Link } from "react-router-dom";
function Cart({ cart, increaseQty, decreaseQty, deleteItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-7xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">

          {cart.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <h2 className="text-xl font-bold">
                Your Cart is Empty
              </h2>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow rounded-lg p-4 flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 rounded object-cover"
                />

                <div className="flex-1">
                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-pink-500 font-semibold">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-4">

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-500 text-white px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <span className="font-bold">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-pink-500 text-white px-3 py-1 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </div>
                </div>
              </div>
            ))
          )}

          <div class="flex items-center gap-4 mb-8">
            <span class="w-8 h-8 rounded-full bg-pink-300 flex items-center justify-center text-sm font-semibold">
              2
            </span>
            <h2 class="text-3xl font-semibold text-gray-700">
              Delivery Information
            </h2>
          </div>
          <form id="checkoutForm" class="space-y-6">

            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block mb-2 text-gray-700">First Name</label>
                <input type="text"
                  class="w-full border border-pink-200 bg-pink-50 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>

              <div>
                <label class="block mb-2 text-gray-700">Last Name</label>
                <input type="text"
                  class="w-full border border-pink-200 bg-pink-50 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>
            </div>

            <div>
              <label class="block mb-2 text-gray-700">Phone Number</label>
              <input type="tel"
                class="w-full border border-pink-200 bg-pink-50 rounded-md p-3" />
            </div>

            <div>
              <label class="block mb-2 text-gray-700">Complete Address</label>
              <textarea rows="4"
                class="w-full border border-pink-200 bg-pink-50 rounded-md p-3"></textarea>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block mb-2 text-gray-700">Delivery Date</label>
                <input type="date"
                  class="w-full border border-pink-200 bg-pink-50 rounded-md p-3" />
              </div>

              <div>
                <label class="block mb-2 text-gray-700">Preferred Time</label>
                <input type="time"
                  class="w-full border border-pink-200 bg-pink-50 rounded-md p-3" />
              </div>
            </div>

            <div>
              <label class="block mb-2 text-gray-700">
                Message on Cake (Optional)
              </label>
              <input type="text"
                class="w-full border border-pink-200 bg-pink-50 rounded-md p-3" />
            </div>


            <div class="mt-12">

              <div class="flex items-center gap-4 mb-8">
                <span class="w-8 h-8 rounded-full bg-pink-300 flex items-center justify-center text-sm font-semibold">
                  3
                </span>
                <h2 class="text-3xl font-semibold text-gray-700">
                  Payment Method
                </h2>
              </div>


              <label class="block border border-pink-300 rounded-lg p-5 cursor-pointer hover:bg-pink-50">
                <div class="flex justify-between items-center">
                  <div class="flex items-start gap-3">
                    <input type="radio"
                      name="payment"
                      value="Online"
                      checked
                      class="mt-1" />
                    <div>
                      <h3 class="font-semibold text-pink-500">
                        Pay Online
                      </h3>
                      <p class="text-sm text-gray-500">
                        Credit/Debit Card, UPI, Netbanking or Wallets
                      </p>
                    </div>
                  </div>

                  <div class="flex gap-2">
                    <span class="border rounded px-2 py-1">💳</span>
                    <span class="border rounded px-2 py-1">📱</span>
                  </div>
                </div>
              </label>


              <label class="block border border-pink-200 rounded-lg p-5 mt-5 cursor-pointer hover:bg-pink-50">
                <div class="flex items-start gap-3">
                  <input type="radio"
                    name="payment"
                    value="COD" />
                  <div>
                    <h3 class="font-semibold text-gray-700">
                      Cash on Delivery
                    </h3>
                    <p class="text-sm text-gray-500">
                      Pay when you receive your order
                    </p>
                  </div>
                </div>
              </label>

            </div>
            <Link to="/checkout">
            <button
              type="submit"
              class="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-lg text-lg font-semibold mt-8">
              Place Order
            </button>
            </Link>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-white shadow rounded-lg p-6 sticky top-5">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Items</span>
              <span>
                {cart.reduce((sum, item) => sum + item.qty, 0)}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span>Delivery</span>
              <span>₹50</span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{total + 50}</span>
            </div>
            <Link to="/checkout">
              <button className="w-full mt-6 bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600" >Place Order</button>
            </Link>


          </div>
        </div>

      </div>

    </div>
  );
}

export default Cart;