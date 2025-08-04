const VideoHeader = (props) => {
    const { moviesData = {}, videoId = "" } = props;
    return (
        <>
            <div>
                <iframe
                    className="w-[100%] h-[100vh]"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&si=NDijSJjNphv_mXNL`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                ></iframe>
            </div>
            <div className="w-[100%] h-[100vh] absolute top-0 text-white px-12 bg-gradient-to-r from-gray-800">
                <div className="mt-80 w-1/4">
                    <h3 className="font-bold text-4xl py-4">{moviesData.now_playing?.[0]?.original_title}</h3>
                    <p>{moviesData.now_playing?.[0]?.overview}</p>
                    <div className="pt-4">
                        <button className="bg-white text-black px-8 py-2 rounded-lg">Play</button> <button className="bg-gray-600 px-6 py-2 rounded-lg ml-2">More Info</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default VideoHeader;