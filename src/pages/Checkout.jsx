function Checkout({ cart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">

        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold text-pink-600">
              Sweet Delights
            </h1>
            <p className="text-gray-500">
              Bakery & Cake Shop
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-2xl font-bold">
              INVOICE
            </h2>
            <p className="text-gray-500">
              #{Date.now()}
            </p>
          </div>
        </div>

        {/* Customer Details */}
        <div className="mt-6">
          <h3 className="font-bold text-lg mb-2">
            Customer Details
          </h3>
          <p>Date: {new Date().toLocaleDateString()}</p>
        </div>

        {/* Items Table */}
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-pink-500 text-white">
                <th className="p-3 text-left">Item</th>
                <th className="p-3">Price</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Amount</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item) => (
                <tr
                  key={item.id}
                  className="border-b"
                >
                  <td className="p-3">
                    {item.name}
                  </td>

                  <td className="p-3 text-center">
                    ₹{item.price}
                  </td>

                  <td className="p-3 text-center">
                    {item.qty}
                  </td>

                  <td className="p-3 text-center">
                    ₹{item.price * item.qty}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* Summary */}
        <div className="mt-8 flex justify-end">
          <div className="w-64">

            <div className="flex justify-between py-2">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div className="flex justify-between py-2">
              <span>Delivery</span>
              <span>₹50</span>
            </div>

            <hr />

            <div className="flex justify-between py-3 text-xl font-bold">
              <span>Total</span>
              <span>₹{total + 50}</span>
            </div>

          </div>
        </div>

        {/* Payment Status */}
        <div className="mt-8 bg-green-100 border border-green-300 text-green-700 p-4 rounded-lg text-center">
          Payment Successful 
        </div>

        {/* Print Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.print()}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg"
          >
            Print Invoice
          </button>
        </div>

      </div>
    </div>
  );
}

export default Checkout;