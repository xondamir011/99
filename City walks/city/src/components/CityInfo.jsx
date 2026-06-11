export default function CityInfo({ city }) {
    if(!city) return null;

  return (
    <div className="absolute right-5 bottom-20 bg-black/50 backdrop-blur-md text-white p-6 rounded-xl max-w-sm">
      <h2 className="text-xl font-bold mb-3">
        Quick Facts
      </h2>

      <p className="text-sm leading-relaxed">
        {city.info}
      </p>
    </div>
  );
}