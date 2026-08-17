import React from "react";

export const Contact = () => {
  return (
    <section className="page">

      <div className="page-card">

        <h1>Contact Us</h1>

        <form>

          <input
            type="text"
            placeholder="Enter your name"
          />

          <input
            type="email"
            placeholder="Enter your email"
          />

          <textarea
            placeholder="Enter your message"
            rows="5"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>
 
      </div>

    </section>
  );
};