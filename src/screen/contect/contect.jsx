import React from 'react'
import Mheader from '../../compuntes/Mheader'
import { useNavigate } from 'react-router-dom';
const Contect = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.setItem("UserAuthenticated", JSON.stringify(false));

        navigate('/Login');
    };
    return (
        <div>
            <Mheader id={"Contect"} />
            <button onClick={logout}>Logout</button>
        </div>
    )
}

export default Contect;