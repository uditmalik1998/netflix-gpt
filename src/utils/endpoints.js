import { TMDB_API_URL } from "./constants";

export const endpoints = {
    now_playing_movies: `${TMDB_API_URL}/movie/now_playing`,
    popular_movies: `${TMDB_API_URL}/movie/popular`,
    top_rated: `${TMDB_API_URL}/movie/top_rated`,
    upcoming: `${TMDB_API_URL}/movie/upcoming`,
    movie_trailer:`${TMDB_API_URL}/movie/{movie_Id}/videos`,
    movie:`${TMDB_API_URL}/search/movie`
}

