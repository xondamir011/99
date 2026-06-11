const CityCard = ({ city, onClick }) => {
  return (
    <div
      onClick={() => onClick(city)}
      className="cursor-pointer rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
    >
      <img src={city.image} className="h-48 w-full object-cover" />
      <div className="p-4 bg-black text-white">
        <h2 className="text-xl font-bold">{city.name}</h2>
        <p>{city.country}</p>
      </div>
    </div>
  );
};

export default CityCard;