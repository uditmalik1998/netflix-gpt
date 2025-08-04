import { useState } from "react";
import { NETFLIX_BACKGROUND } from "../utils/constants";
import { useSelector } from "react-redux";
import { lang } from "../utils/language";
import { fetchMovieDetails } from "../utils/api-manager";
import MoviesCardList from "./moviescardlist";


const GptSearch = () => {
    const [input, setInput] = useState("");
    const [searchMovies, setSearchMovies] = useState({});
    const language = useSelector(state => state.config.lang);

    const handleSearchMovie = async () => {
        const result = await fetchMovieDetails(input);
        setSearchMovies({ movies: result, movieName: input });
        console.log(result, "***");
    }

    return (
        <div>
            <div>
                <img src={NETFLIX_BACKGROUND} alt="background_image..." />
            </div>
            <div className="flex justify-center">
                <form className="absolute top-[20%] bg-black rounded-lg p-2" onSubmit={(e) => e.preventDefault()}>
                    <input className="m-2 p-2 w-72 rounded-lg" onChange={(e) => setInput(e.target.value)} type="text" placeholder={lang[language].gptSearchPlaceHolder} />
                    <button className="text-white p-2 m-2 bg-red-700 rounded-lg" onClick={handleSearchMovie}>{lang[language].search}</button>
                </form>
            </div>
            {searchMovies.movies && <div className="absolute top-96">
                <MoviesCardList heading={searchMovies.movieName} data={searchMovies.movies} />
            </div>}
        </div>
    )
}

export default GptSearch;