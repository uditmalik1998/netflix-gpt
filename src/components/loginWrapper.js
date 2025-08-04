import React, { useState } from 'react'
import Login from './login'
import { NETFLIX_BACKGROUND } from '../utils/constants';


const LoginWrapper = () => {
    const [isLoginForm, setIsLoginForm] = useState(false);
    return (
        <div>
            <div><img src={NETFLIX_BACKGROUND} alt="background_image..." /></div>
            <Login setIsLoginForm={setIsLoginForm} isLoginForm={isLoginForm} />
        </div>
    )
}

export default LoginWrapper;