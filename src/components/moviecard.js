import React from "react";
import { MOVIES_IMAGE_URL } from "../utils/constants";

const MovieCard = (props) => {
    const { imagePath = "" } = props;
    return (<div className="flex-shrink-0">
        <img className="w-40 rounded-lg" src={`${MOVIES_IMAGE_URL}${imagePath}`} alt="..." />
    </div>)
}

export default MovieCard;