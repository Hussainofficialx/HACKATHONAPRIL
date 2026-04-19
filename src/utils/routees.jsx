import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import PubilcRoutes from './pubilcRoutes';
import ProtecterRoutes from './ProtecterRoutes';
import { protecterRoutesData, pubilcRoutesData } from './all-Routes';
import Navbar from '../screen/Navbar';

const MYRoutees = () => {

    const [checkUserAuthStatus, setCheckUserAuthStatus] = useState(true);
    const navigate = useNavigate();
    const { pathname } = useLocation();
    console.log('Current path: ', pathname);

    useEffect(() => {
        if (localStorage.getItem('UserAuthenticated') != null) {
            const fetchUserAuthStatus = localStorage.getItem('UserAuthenticated');
            const authStatus = JSON.parse(fetchUserAuthStatus);
            setCheckUserAuthStatus(authStatus);
            console.log('User auth status fetched: ', authStatus);
        }

        else {
            localStorage.setItem("UserAuthenticated", JSON.stringify(false));
            setCheckUserAuthStatus(false);
            console.log('Auth status set succesfully!');
        };
    }, [pathname]);

    useEffect(() => {
        if (checkUserAuthStatus == false && protecterRoutesData.includes(pathname)) {
            navigate(pubilcRoutesData[0]);
        }

        else if (checkUserAuthStatus == true && pubilcRoutesData.includes(pathname)) {
            navigate(protecterRoutesData[0]);
        }
    }, [checkUserAuthStatus]);

    return (
        <>
            {checkUserAuthStatus && <Navbar />}
            {
                (checkUserAuthStatus == true)
                    ?
                    (<ProtecterRoutes />)
                    :
                    (<PubilcRoutes />)
            }
        </>
    );
};

export default MYRoutees;