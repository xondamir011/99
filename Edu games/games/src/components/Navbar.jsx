import { BookOpen, Home, Trophy, User } from "lucide-react";

const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">EduGames</h1>
              <p className="text-xs text-white/80">Interaktiv O'yinlar</p>
            </div>
          </div>

          <nav className="flex items-center space-x-4">
            <button 
              onClick={() => setActiveTab('home')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${activeTab === 'home' ? 'bg-white/20' : 'hover:bg-white/10'}`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Asosiy</span>
            </button>
            <button 
              onClick={() => setActiveTab('rating')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${activeTab === 'rating' ? 'bg-white/20' : 'hover:bg-white/10'}`}
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">Reyting</span>
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${activeTab === 'profile' ? 'bg-white/20' : 'hover:bg-white/10'}`}
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profil</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;