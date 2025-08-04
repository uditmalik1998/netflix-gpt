import { AUTHORIZATION_TOKEN } from "./constants";
import { endpoints } from "./endpoints";

export const fetchNowPlayingMovies = async () => {
    const data = await fetch(endpoints.now_playing_movies, {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: AUTHORIZATION_TOKEN
        }
    });

    const json = await data.json();
    return json.results;
}

export const fetchPopularMovies = async () => {
    const data = await fetch(endpoints.popular_movies, {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: AUTHORIZATION_TOKEN
        }
    });

    const json = await data.json();
    return json.results;
}

export const fetchTopRatedMovies = async () => {
    const data = await fetch(endpoints.top_rated, {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: AUTHORIZATION_TOKEN
        }
    });

    const json = await data.json();
    return json.results;
}

export const fetchUpcomingMovies = async () => {
    const data = await fetch(endpoints.upcoming, {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: AUTHORIZATION_TOKEN
        }
    });

    const json = await data.json();
    return json.results;
}

export const fetchMovieTrailer = async (movieId) => {
    const data = await fetch(endpoints.movie_trailer.replace("{movie_Id}", movieId), {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: AUTHORIZATION_TOKEN
        }
    });
    const json = await data.json();
    return json.results
}

export const fetchMovieDetails = async (movieName) => {
    const data = await fetch(`${endpoints.movie}?query=${movieName}&include_adult=false&language=en-US&page=1`, {
        method: "GET",
        headers: {
            accept: "application/json",
            authorization: AUTHORIZATION_TOKEN
        }
    });
    const json = await data.json();
    return json.results;
}