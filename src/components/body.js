import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './header';

const Body = () => {
    return (
        <>
            <Header/>
            <Outlet />
        </>
    )
}

export default Body