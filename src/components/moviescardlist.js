import MovieCard from "./moviecard";

const MoviesCardList = (props) => {

    const { data = [], heading = "" } = props;

    return (
        <div>
            <h2 className="p-4 font-bold text-2xl text-white">{heading}</h2>
            <div className="flex space-x-4 overflow-x-scroll scrollbar-hide p-4">
                {data?.length > 0 && data.map((item) => <MovieCard key={item?.id} imagePath={item?.poster_path} />)}
            </div>
        </div>)
}

export default MoviesCardList;