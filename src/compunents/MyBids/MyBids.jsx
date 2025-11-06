import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContex";
import Swal from "sweetalert2";

const MyBids = () => {
  const { users } = use(AuthContext);
  const [bids, setBids] = useState([]);
  useEffect(() => {
    if (users?.email)
      fetch(`http://localhost:3000/bids?email=${users?.email}`)
        .then((res) => res.json())
        .then((data) => {
          console.log("data bids is here", data);
          setBids(data);
        });
  }, [users?.email]);
  const handleRemove = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`,{
            method:'DELETE',
        }) 
        .then(res=>res.json())
     .then(data=>{
        if(data.deletedCount){

            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
            // remove before load 
            const remaining = bids.filter(bid=>bid._id!==_id)
            setBids(remaining)
        }
       
     })
      }
    });
  };
  return (
    <div>
      My Bids: {bids.length}
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>seller</th>
              <th>Bid price</th>
              <th>status</th>
              <th>Actons</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {bids.map((bid, index) => (
              <tr key={bid._id}>
                <th>{index + 1}</th>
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
                      <div className="font-bold">Hart Hagerty</div>
                      <div className="text-sm opacity-50">United States</div>
                    </div>
                  </div>
                </td>
                <td>
                  Zemlak, Daniel and Leannon
                  <br />
                  <span className="badge badge-ghost badge-sm">
                    Desktop Support Technician
                  </span>
                </td>
                <td>{bid.bid_price}</td>
                <td>
                  {bid.status === "pending" ? (
                    <div className="badge badge-warning">{bid.status}</div>
                  ) : (
                    <div className="badge badge-success">{bid.status}</div>
                  )}
                </td>
                <th>
                  <button
                    onClick={() => handleRemove(bid._id)}
                    className="btn btn-ghost btn-xs btn-outline"
                  >
                    remove bid
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
