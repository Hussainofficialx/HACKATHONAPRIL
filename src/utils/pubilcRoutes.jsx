import React from 'react'
import { Routes, Route } from "react-router-dom";
import Login from '../screen/Login/Login.jsx';
import Signup from '../screen/sign up/signup';
const PubilcRoutes = () => {
    return (
        <Routes>
            < Route path='/Login' element={<Login />} />
            < Route path='/Signup' element={<Signup />} />
        </Routes >
    )


}

export default PubilcRoutes