import React, { useEffect } from 'react'
import { onAuthStateChanged, signOut } from "firebase/auth"
import { auth } from '../firebase';
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../store/userSlice";
import { LANGUAGE_CONSTANTS, NETFLIX_LOGO } from '../utils/constants';
import { toggleGpt, updateAppLanguage } from '../store/configSlice';

const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isGpt = useSelector(state => state.config.isGpt);

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                dispatch(addUser({ uid: user.uid, name: user.displayName, email: user.email }));
                navigate("/");
            } else {
                dispatch(removeUser());
                navigate("/login");
            }
        });

        return () => unSubscribe();
    }, [])

    const handleSignOut = () => {
        signOut(auth).then(() => {
        }).catch((error) => {
        })
    }

    const handleGptToggle = () => {
        dispatch(toggleGpt());
    }

    const handleLanguageChange = (e) => {
        console.log(e.target.value);
        dispatch(updateAppLanguage(e.target.value));
    }
    return (
        <div className="absolute z-50 flex items-center justify-between w-[100%]">
            <img className="w-40" src={NETFLIX_LOGO} alt="..." />
            <div>
                {isGpt  && <select className="bg-violet-800 text-white rounded-lg px-2 py-1 m-2" onChange={handleLanguageChange}>
                    {LANGUAGE_CONSTANTS.map((lang) => <option value={lang.key} key={lang.key}>{lang.name}</option>)}
                </select>}
                <button className="text-white bg-purple-800 rounded-lg py-1 px-2 m-2" onClick={handleGptToggle}>Search Gpt</button>
                <button className="text-white cursor-pointer mr-4 bg-red-700 rounded-lg px-2 py-1" onClick={handleSignOut}>Sign out</button>
            </div>
        </div>
    )
}

export default Header;