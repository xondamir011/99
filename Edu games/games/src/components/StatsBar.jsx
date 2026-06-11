
const StatsBar = () => {
  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 py-8 mb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition">
            <div className="text-3xl font-bold text-blue-600">12</div>
            <div className="text-sm text-gray-600">Fanlar</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition">
            <div className="text-3xl font-bold text-green-600">25</div>
            <div className="text-sm text-gray-600">Savollar</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition">
            <div className="text-3xl font-bold text-purple-600">500+</div>
            <div className="text-sm text-gray-600">O'quvchilar</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition">
            <div className="text-3xl font-bold text-orange-600">24/7</div>
            <div className="text-sm text-gray-600">Mavjud</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;