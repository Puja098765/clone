const Video = () => {
    return (
        <div className="w-full min-h-screen bg-gray-950 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-5xl aspect-video relative">
            <iframe className="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/p4D-SAh5IGU?autoplay=1&mute=1" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen ></iframe>

        </div>
        </div>
    );
};
export default Video;