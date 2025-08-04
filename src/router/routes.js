import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import Body from "../components/body";
import LoginWrapper from "../components/loginWrapper";
import Home from "../components/home";
import ActionForm from "../components/actionForm";

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Body />}>
            <Route path="login" element={<LoginWrapper />} />
            <Route path="/" element={<Home/>}/>
            <Route path="profile" element={<ActionForm/>}/>
        </Route>
    )
);

export default router;
