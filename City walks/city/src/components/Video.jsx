const VideoPlayer = ({ video }) => {
  return (
    <div className="w-full h-screen">
      <iframe
        className="w-full h-full"
        src={video}
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoPlayer;