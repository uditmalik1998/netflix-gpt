import React, { useRef, useState } from 'react'
import { loginFormValidate } from "../utils/helper";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { useDispatch } from "react-redux";
import { addUser } from '../store/userSlice';

const Login = (props) => {
    const [error, setError] = useState(null);
    const { isLoginForm = true, setIsLoginForm = () => { } } = props;
    const email = useRef(null);
    const password = useRef(null);
    const name = useRef(null);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const validate = loginFormValidate(email.current.value, password.current.value);
        setError(validate);
        if (validate) return;

        if (isLoginForm) {
            signInWithEmailAndPassword(auth, email.current.value, password.current.value).then((userCredential) => {
                const user = userCredential.user;
                // dispatch(addUser({ uid: user.uid,name: user.displayName, email: user.email }));
                // console.log(user);
            }).catch((error) => {
                const errorCode = error.code;
                // const errorMessage = error.message;
                // console.log(`${errorCode} - ${errorMessage}`);
                setError(errorCode);
            });
        } else {
            createUserWithEmailAndPassword(auth, email.current.value, password.current.value).then((userCredential) => {
                const user = userCredential.user;
                dispatch(addUser({ uid: user.uid, name: name.current.value, email: user.email }));
                updateProfile(user, { displayName: name.current.value }).then(() => {
                }).catch((error) => {
                    setError(error.message)
                })
                // console.log(user);
            }).catch((error) => {
                const errorCode = error.code;
                // const errorMessage = error.message;
                // console.log(`${errorCode} - ${errorMessage}`);
                setError(errorCode);
            });
        }
    }

    return (
        <div className="absolute top-44 left-[35rem]">
            <form className="flex flex-col text-white py-8 px-12 bg-black border-none rounded-2xl" onSubmit={handleSubmit}>
                <p className="text-2xl pb-4 font-bold">{isLoginForm ? "Sign In" : "Sign Up"}</p>
                {!isLoginForm && <input className="my-4 p-2 border-none rounded-lg text-black outline-none w-64" type="text" placeholder="Name" ref={name} />}
                <input className="my-4 p-2 border-none rounded-lg text-black outline-none w-64" type="email" placeholder="Email" ref={email} />
                <input className="my-4 p-2 border-none rounded-lg text-black outline-none w-64" type="password" placeholder="Password" ref={password} />
                <p className="text-red-700 font-bold">{error}</p>
                <button className="bg-red-700 py-2 rounded-lg mt-4">{isLoginForm ? "Sign In" : "Sign Up"}</button>
                <div className="pt-4">
                    <span>{isLoginForm ? "New to Netflix?" : "Already an account,"}</span>
                    <span className="cursor-pointer underline" onClick={() => setIsLoginForm(!isLoginForm)}>{isLoginForm ? " Sign Up now" : " Let Sign In"}</span>
                </div>
            </form>
        </div>
    )
}

export default Login