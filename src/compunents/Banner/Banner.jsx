import React, { useState } from "react";
import banner1 from "../../assets/banner1.png";
import banner2 from '../../assets/bg-hero-right.png'

const Banner = () => {
  const [activebtn, setActivebtn] = useState("watch");
  return (
    <div>
      <div className="bg-linear-to-r from-[#FFE6FD] to-[#E0F8F5]">
        <div className="flex justify-between">
          <img src={banner1} className="w-30" alt="" />

          <div>
            <div className="text-center py-3 space-y-5">
              <h1 className="text-5xl ">
                Deal your Products <br /> in a Smart way !
              </h1>
              <p>
                SmartDeals helps you sell, resell, and shop from trusted local
                sellers — all in one place!
              </p>
              <div className="join">
                <div>
                  <label className="input validator join-item">
                    {/* <svg
                      className="h-[1em] opacity-50"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                      </g>
                    </svg> */}
                    <input
                      type="email"
                      placeholder="search For Products, Categoriees..."
                      required
                    />
                  </label>
                  <div className="validator-hint hidden">
                    Enter valid email address
                  </div>
                </div>
                <button className="btn btn-neutral join-item">search</button>
              </div>
              <div className="gap-4">
                <button
                  onClick={() => setActivebtn("watch")}
                  className={`btn mr-2 ${
                    activebtn === "watch" ? "btn-primary" : ""
                  }`}
                >
                  Watch All Products
                </button>
                <button
                  onClick={() => setActivebtn("post")}
                  className={`btn ${activebtn === "post" ? "btn-primary" : ""}`}
                >
                  Post an Product
                </button>
              </div>
            </div>
          </div>
          <img src={banner2} className="w-30" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Banner;

{/* <div className="text-center py-3 space-y-5">
  <h1 className="text-5xl ">
    Deal your Products <br /> in a Smart way !
  </h1>
  <p>
    SmartDeals helps you sell, resell, and shop from trusted local sellers — all
    in one place!
  </p>
  <div className="join">
    <div>
      <label className="input validator join-item">
        <svg
          className="h-[1em] opacity-50"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2.5"
            fill="none"
            stroke="currentColor"
          >
            <rect width="20" height="16" x="2" y="4" rx="2"></rect>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
          </g>
        </svg>
        <input
          type="email"
          placeholder="search For Products, Categoriees..."
          required
        />
      </label>
      <div className="validator-hint hidden">Enter valid email address</div>
    </div>
    <button className="btn btn-neutral join-item">search</button>
  </div>
  <div className="gap-4">
    <button
      onClick={() => setActivebtn("watch")}
      className={`btn mr-2 ${activebtn === "watch" ? "btn-primary" : ""}`}
    >
      Watch All Products
    </button>
    <button
      onClick={() => setActivebtn("post")}
      className={`btn ${activebtn === "post" ? "btn-primary" : ""}`}
    >
      Post an Product
    </button>
  </div>
</div>; */}
