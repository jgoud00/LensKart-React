import React from 'react';

const Order = () => {
  return (
    <section className="py-16 px-5 flex justify-center">
      <div className="bg-white dark:bg-gray-800 p-8 md:p-10 w-full max-w-lg rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] transition-all duration-300 border border-gray-100 dark:border-gray-700">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-blue-600 dark:text-blue-400">
          Place Your Order
        </h2>
        
        <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
          <div>
            <label className="block mb-2 font-bold text-sm text-gray-700 dark:text-gray-300">Phone Number</label>
            <input 
              type="tel" 
              placeholder="Enter your phone number" 
              required 
              className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-bold text-sm text-gray-700 dark:text-gray-300">Full Name</label>
            <input 
              type="text" 
              placeholder="Enter your full name" 
              required 
              className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-bold text-sm text-gray-700 dark:text-gray-300">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required 
              className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-bold text-sm text-gray-700 dark:text-gray-300">Select Frame</label>
            <select className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300">
              <option>Classic Black Frame</option>
              <option>Modern Transparent</option>
              <option>Premium Metal Frame</option>
              <option>Round Vintage</option>
              <option>Luxury Gold Frame</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-bold text-sm text-gray-700 dark:text-gray-300">Prescription Details</label>
            <textarea 
              rows="4" 
              placeholder="Enter prescription details"
              className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 resize-y"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-orange-500 text-white font-bold py-3 px-4 rounded-md text-lg transition-all duration-300 hover:scale-[1.02]"
          >
            Submit Order
          </button>
        </form>
      </div>
    </section>
  );
};

export default Order;
