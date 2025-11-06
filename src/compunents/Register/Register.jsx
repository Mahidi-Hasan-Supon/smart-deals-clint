import { AuthCredential } from "firebase/auth/web-extension";
import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../context/AuthContex";

const Register = () => {
  const { createUsers, users, setUsers, updateProfileFunc,signInWithPopupFunc } = use(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    const displayName = e.target.name.value;
    const photoURL = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(displayName, photoURL, email, password);

    createUsers(email, password)
      .then((res) => {
        console.log(res.user);
        updateProfileFunc(displayName, photoURL)
          .then(() => {
            // Profile updated!
            // ...
            console.log(res.user);
            setUsers(null);
          })
          .catch((error) => {
            // An error occurred
            // ...
            console.log(error);
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
      });
  };
  const handleGoogle=()=>{
      signInWithPopupFunc()
      
      .then(res=>{
        console.log(res.user);
        const newUsers = {
          name:res.user.displayName,
          email:res.user.email,
          image:res.user.photoURL


        }
        fetch('http://localhost:3000/users',{
          method:'POST',
          headers:{
            'content-type':'application/json'
          },
          body:JSON.stringify(newUsers)
        })
        .then(res=>res.json())
        .then(data=>{
          console.log('fetch the users data',data);
        })
      })
      .catch(e=>{
        console.log(e);
      })
  }
  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto mt-20 shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Register now!</h1>
        <p>
          Already have an account?please{" "}
          <Link to='/login' className="text-blue-500">Login Now</Link>
        </p>
       
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                placeholder="Name"
                name="name"
              />
              {/* photo url */}
              <label className="label">Photo URL</label>
              <input
                type="text"
                className="input"
                placeholder="Photo url"
                name="photo"
              />
              {/* email set */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                name="email"
              />
              {/* password */}
              <label className="label">Password</label>
              <input
                type="text"
                className="input"
                placeholder="Password"
                name="password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4">
                Register
              </button>
            </fieldset>
          </form>
        
      </div>
     <div className="flex items-center gap-3"> 
       <p className="flex-1 border-t border-gray-300"></p>
       <p>OR</p>
       <p className="flex-1 border-t border-gray-300"></p>
     </div>
      {/* Google */}
      <button onClick={handleGoogle} className="btn btn-secondary w-90 mx-auto text-black mb-4 border-[#e5e5e5]">
        <svg
          aria-label="Google logo"
          width="16"
          height="16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <g>
            <path d="m0 0H512V512H0" fill="#fff"></path>
            <path
              fill="#34a853"
              d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
            ></path>
            <path
              fill="#4285f4"
              d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
            ></path>
            <path
              fill="#fbbc02"
              d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
            ></path>
            <path
              fill="#ea4335"
              d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
            ></path>
          </g>
        </svg>
        Login with Google
      </button>
    </div>
  );
};

export default Register;
