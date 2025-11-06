import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContex";
import { auth } from "../firebase/firebase.init";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";


const googleProvider = new GoogleAuthProvider()
const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);
  const createUsers = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth,email, password);
  };
  const signInUsers=(email,password)=>{
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,password)
  }
  const updateProfileFunc=(displayName,photoURL)=>{
    setLoading(true)
    return updateProfile(auth.currentUser,{
      displayName,
      photoURL
    })
  }
  const signOutFunc=()=>{
    return signOut(auth)
  }
  const signInWithPopupFunc=()=>{
    return signInWithPopup(auth,googleProvider)
  }
  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUsers)=>{
      setUsers(currentUsers)
      setLoading(false)
    })
    return ()=>{
        unsubscribe()
    }
  },[])
  const authInfo = {
    createUsers,
    users,
    loading,
    signInUsers,
    updateProfileFunc,
    signOutFunc,
    signInWithPopupFunc,
  };
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
