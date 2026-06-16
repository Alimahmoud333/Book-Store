import React from "react";
import { TITLE } from "../../constant";

export default function DetailsPage() {
  return (
    <div
      className="container py-5"
      style={{ backgroundColor: "#000", color: "#fff", borderRadius: "12px" }}>
      {/* HEADER */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">About {TITLE} Store</h1>
        <p className="text-secondary">
          Learn more about our bookstore, mission, and services.
        </p>
      </div>

      {/* WHO WE ARE */}
      <section className="mb-5">
        <h3 className="fw-bold">Who We Are</h3>
        <p>
          BookAli is a modern online bookstore dedicated to bringing readers the
          best selection of books across genres. We combine technology with a
          passion for literature to deliver a seamless shopping experience.
        </p>
      </section>

      {/* OUR MISSION */}
      <section className="mb-5">
        <h3 className="fw-bold">Our Mission</h3>
        <p>
          Our mission is to make reading accessible, enjoyable, and affordable
          for everyone. We aim to connect readers with trusted authors and
          provide fast, secure, and reliable service.
        </p>
      </section>

      {/* SERVICES */}
      <section className="mb-5">
        <h3 className="fw-bold">Services We Offer</h3>
        <ul>
          <li>Wide collection of books across categories</li>
          <li>Secure online ordering and payment</li>
          <li>Wishlist and personalized recommendations</li>
          <li>Fast and reliable delivery</li>
          <li>Customer support and easy returns</li>
        </ul>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mb-5">
        <h3 className="fw-bold">Why Choose {TITLE}?</h3>
        <p>
          We stand out by offering a curated selection of books, competitive
          prices, and a user-friendly platform. Our customers trust us for our
          quality service and dedication to promoting reading culture.
        </p>
      </section>




    </div>
  );
}
