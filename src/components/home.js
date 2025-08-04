import React, { useState, useEffect } from 'react'
import { fetchMovieTrailer, fetchNowPlayingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchUpcomingMovies } from '../utils/api-manager';
import MoviesCardList from './moviescardlist';
import VideoHeader from './videoHeader';
import { useSelector } from "react-redux";
import GptSearch from './gptSearch';

const Home = () => {
    const [moviesData, setMoviesData] = useState({});
    const [videoId, setVideoId] = useState("");
    const isGpt = useSelector(state => state.config.isGpt);

    useEffect(() => {
        const fetchData = async () => {
            try {

                const allLayoutData = await Promise.allSettled([fetchNowPlayingMovies(), fetchPopularMovies(), fetchTopRatedMovies(), fetchUpcomingMovies()]);

                setMoviesData({ "now_playing": allLayoutData?.[0]?.value, "popular": allLayoutData?.[1]?.value, "top_rated": allLayoutData?.[2]?.value, "upcoming": allLayoutData?.[3]?.value });

                const videoData = await fetchMovieTrailer(allLayoutData?.[0]?.value?.[0]?.id);
                const filterVideoData = videoData.find((item) => item.type === "Trailer") || videoData?.[0];
                setVideoId(filterVideoData.key);
            } catch (error) {
                console.log(error);
            }
        }

        fetchData();
    }, []);

    return (
        <div>
            {isGpt ? <GptSearch /> :
                <>
                    <VideoHeader videoId={videoId} moviesData={moviesData} />

                    <div className="bg-black">
                        <div className="relative -top-44">
                            {moviesData.now_playing?.length > 0 && <MoviesCardList data={moviesData.now_playing} heading="Now Playing" />}

                            {moviesData.popular?.length > 0 && <MoviesCardList data={moviesData.popular} heading="Popular" />}
                            {moviesData.top_rated?.length > 0 && <MoviesCardList data={moviesData.top_rated} heading="Top Rated" />}
                            {moviesData.upcoming?.length > 0 && <MoviesCardList data={moviesData.upcoming} heading="Upcoming" />}
                        </div>
                    </div>
                </>}
        </div>
    )
}

export default Home;