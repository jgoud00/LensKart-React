import React from 'react';

const Order = () => {
  return (
    <section className="form-section">
      <h2>Place Your Order</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Phone Number</label>
        <input type="tel" placeholder="Enter your phone number" required />

        <label>Full Name</label>
        <input type="text" placeholder="Enter your full name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Select Frame</label>
        <select>
          <option>Classic Black Frame</option>
          <option>Modern Transparent</option>
          <option>Premium Metal Frame</option>
          <option>Round Vintage</option>
          <option>Luxury Gold Frame</option>
        </select>

        <label>Prescription Details</label>
        <textarea rows="4" placeholder="Enter prescription details"></textarea>

        <button type="submit">Submit Order</button>
      </form>
    </section>
  );
};

export default Order;
