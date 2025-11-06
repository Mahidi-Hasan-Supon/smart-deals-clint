import React from "react";
import { Link } from "react-router";

const Product = ({product}) => {
    const {image,price_min,price_max,title}=product
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure className="px-5 pt-10">
        <img
          src={image}
          alt="Shoes"
          className="rounded-xl"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>
         $ {price_min} - {price_max}
        </p>
        <div className="card-actions">
          <Link to={`/ProductDetails/${product._id}`} className="btn btn-primary w-full">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default Product;
