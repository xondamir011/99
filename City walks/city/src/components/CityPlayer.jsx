export default function CityPlayer({ city , mode }) {
  if (!city) return null;

  const videoUrl =
    city.videos
      ? city.videos[mode]
      : city.video;

  return (

     <iframe src={`${videoUrl}?autoplay=1&mute=1`} title={city.name} allow="autoplay; encrypted-media" 
     allowFullScreen className="absolute top-0 left-0 w-full h-full"/>
     
  );
}