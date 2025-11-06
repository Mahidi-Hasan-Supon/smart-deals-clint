import React, { Suspense } from "react";
import Banner from "../Banner/Banner";
import LatestProducts from "../LatestProducuts/LatestProducts";

const latestProductsPromise = fetch(
  "http://localhost:3000/latest-products"
).then((res) => res.json());
const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <Suspense fallback="Loading...">
        <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
      </Suspense>
    </div>
  );
};

export default Home;
