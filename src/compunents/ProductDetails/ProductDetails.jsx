import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../context/AuthContex";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { users } = use(AuthContext);
  const [bids, setBids] = useState([]);
  const modalRef = useRef(null);
  const details = useLoaderData();
  console.log(details);
  const {
    image,
    description,
    usage,
    condition,
    price_min,
    price_max,
    _id:productId,
    contact,
    location,
    status,
  } = details || {};
  const handleModal = () => {
    modalRef.current.showModal();
  };
  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("data is more", data);
        setBids(data);
      });
  }, [productId]);
  const handleModalSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bids = e.target.bids.value;
    console.log(productId, name, email, bids);
    const newBid = {
      product: productId,
      buyer_name: name,
      buyer_image:users?.photoURL,
      buyer_email: email,
      bid_price: bids,
      status: "pending",
    };
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          modalRef.current.close();
         
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });

           newBid._id = data.insertedId
          const newBids = [...bids,newBid]
          newBids.sort((a,b)=>b.bid_price - a.bid_price)
          setBids(newBids)
        }
      });
  };
  return (
    <div>
      {/* product details */}
      <div className="grid grid-cols-2 w-3xl mx-auto py-10 gap-4">
        <div>
          <img src={image} className="h-[300px] w-[300px]" alt="" />
          <div className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <h2 className="card-title">Product Description</h2>
              <div className="flex gap-9 border-b border-gray-200">
                <p>usage:{usage}</p>
                <p>condition:{condition}</p>
              </div>
              <p>{description}</p>
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div className="card  bg-base-100  shadow-sm">
            <div className="card-body">
              <p>
                {" "}
                <span className="text-blue-600 font-bold">
                  {" "}
                  {price_min} - {price_max}{" "}
                </span>{" "}
                <br /> Price starts from
              </p>
            </div>
          </div>
          <div className="card  bg-base-100  shadow-sm">
            <div className="card-body">
              <h1>Product Details</h1>
              <p> Product Id: {productId} </p>
            </div>
          </div>
          <div className="card  bg-base-100  shadow-sm">
            <div className="card-body">
              <h1 className="text-md font-semibold">seller information</h1>
              <p>
                Location:{location} <br />
                contact:{contact} <br />
                status:{status}
              </p>
            </div>
          </div>
          <div>
            <button onClick={handleModal} className="btn w-full btn-primary">
              I want Buy This Product
            </button>
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <dialog
              ref={modalRef}
              className="modal modal-bottom sm:modal-middle"
            >
              <div className="modal-box">
                <h3 className="font-bold text-lg">
                  Give Seller Your Offered Price
                </h3>
                <form onSubmit={handleModalSubmit}>
                  <fieldset className="fieldset">
                    <label className="label">Name</label>
                    <input
                      type="name"
                      className="input"
                      name="name"
                      readOnly
                      defaultValue={users?.displayName}
                    />
                    <label className="label">email</label>
                    <input
                      type="email"
                      className="input"
                      name="email"
                      readOnly
                      defaultValue={users?.email}
                    />
                    <label className="label">Bids</label>
                    <input
                      type="text"
                      className="input"
                      name="bids"
                      placeholder="Your bids"
                    />
                    <button className="btn btn-neutral mt-4">
                      Please your bids
                    </button>
                  </fieldset>
                </form>
                <div className="modal-action">
                  <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn">Close</button>
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
      {/* product bids */}
      <div>
        <h2 className="text-5xl text-amber-600">
          {" "}
          Bids For This Products: {bids.length}
        </h2>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL.No</th>
                <th>Name</th>
                <th>seller</th>
                <th>bid price</th>
                <th>actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
             {
              bids.map((bid,index)=>
                 <tr>
                <th>{index+1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{bid.buyer_name}</div>
                    </div>
                  </div>
                </td>
                <td>
                 {bid.buyer_email}
                 
                </td>
                <td>{bid.bid_price}</td>
                <th>
                  <button className="btn btn-ghost btn-xs">details</button>
                </th>
              </tr>
              )
             }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
