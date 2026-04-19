import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from '../screen/Home/Home';
import About from '../screen/About/About';
import Contect from '../screen/contect/contect';
import Ai from '../screen/Aicenter/Ai';
const ProtecterRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            < Route path='/About' element={<About />} />
            < Route path='/Contect' element={<Contect />} />
            < Route path='/Ai' element={<Ai />} />
        </Routes>
    )
}

export default ProtecterRoutes