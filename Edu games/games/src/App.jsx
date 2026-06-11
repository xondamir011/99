import React, { useState, useEffect } from 'react';
import { BookOpen, Calculator, Globe, Atom, Code, Leaf, Clock, Book, Map, Zap, Languages, TrendingUp, Menu, X, Home, Trophy, User, CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import './App.css';
import Navbar from "./components/Navbar.jsx";
import StatsBar from './components/StatsBar.jsx';
import GameCard from './components/GameCard.jsx';
import QuizGame from './components/QuizGame.jsx'

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [playingGame, setPlayingGame] = useState(null);

  const games = [
    {
      icon: Calculator,
      title: 'Matematika',
      description: 'Tez hisoblash, algebra va geometriya bo\'yicha testlar.',
      color: 'bg-gradient-to-br from-blue-500 to-blue-700'
    },
    {
      icon: Languages,
      title: 'Ingliz tili',
      description: 'Grammar, vocabulary va conversation.',
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-700'
    },
    {
      icon: Atom,
      title: 'Kimyo',
      description: 'Atom, molekula, reaksiyalar bo\'yicha savollar.',
      color: 'bg-gradient-to-br from-green-500 to-green-700'
    },
    {
      icon: Leaf,
      title: 'Biologiya',
      description: 'Anatomiya, o\'simliklar va ekologiya savollari.',
      color: 'bg-gradient-to-br from-teal-500 to-teal-700'
    },
    {
      icon: Clock,
      title: 'Tarix',
      description: 'Qadimiy voqealar, shaxslar va madaniyat.',
      color: 'bg-gradient-to-br from-amber-500 to-amber-700'
    },
    {
      icon: Map,
      title: 'Geografiya',
      description: 'Mamlakatlar, shaharlar va tabiiy hodisalar.',
      color: 'bg-gradient-to-br from-emerald-500 to-emerald-700'
    },
    {
      icon: Code,
      title: 'Informatika',
      description: 'Dasturlash, algoritmlar va texnologiya.',
      color: 'bg-gradient-to-br from-purple-500 to-purple-700'
    },
    {
      icon: Globe,
      title: 'Turk tili',
      description: 'So\'z boyligi, grammatika va muloqot.',
      color: 'bg-gradient-to-br from-rose-500 to-rose-700'
    },
    {
      icon: Languages,
      title: 'Rus tili',
      description: 'Grammatika, lug\'at va amaliy mashqlar.',
      color: 'bg-gradient-to-br from-red-500 to-red-700'
    },
    {
      icon: BookOpen,
      title: 'Ona tili',
      description: 'Grammatika, imlo va qiziqarli testlar.',
      color: 'bg-gradient-to-br from-cyan-500 to-cyan-700'
    },
    {
      icon: Book,
      title: 'Adabiyot',
      description: 'She\'rlar, asarlar va yozuvchilar haqida.',
      color: 'bg-gradient-to-br from-pink-500 to-pink-700'
    },
    {
      icon: Zap,
      title: 'Fizika',
      description: 'Kuch, energiya va tabiat qonunlari.',
      color: 'bg-gradient-to-br from-yellow-500 to-yellow-700'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {playingGame && (
        <QuizGame
          gameName={playingGame}
          onClose={() => setPlayingGame(null)}
        />
      )}

      {activeTab === 'home' && (
        <>
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Bilimingizni Sinab Ko'ring! 🎓
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                12 ta turli fandan testlar va interaktiv o'yinlar. Har bir test 20 ta savoldan iborat!
              </p>
            </div>
          </div>

          <StatsBar />

          <div className="container mx-auto px-4 pb-16">
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Barcha O'yinlar</h3>
              <p className="text-gray-600">O'zingizga mos fanni tanlang va bilimingizni sinab ko'ring</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map((game, index) => (
                <GameCard
                  key={index}
                  icon={game.icon}
                  title={game.title}
                  description={game.description}
                  color={game.color}
                  onClick={() => setPlayingGame(game.title)}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'rating' && (
        <div className="container mx-auto px-4 py-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">🏆 Top O'quvchilar</h3>
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((rank) => (
                <div key={rank} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                      rank === 2 ? 'bg-gray-300 text-gray-700' :
                      rank === 3 ? 'bg-amber-600 text-white' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {rank}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">O'quvchi #{rank}</div>
                      <div className="text-sm text-gray-500">Level {10 - rank}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600 text-lg">{1000 - rank * 100} ball</div>
                    <div className="text-sm text-gray-500">{50 - rank * 5} test</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-6 mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Mehmon Foydalanuvchi</h3>
                  <p className="text-gray-600">Level 1 - Yangi boshlovchi</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">0</div>
                  <div className="text-sm text-gray-600">Ball</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600">0</div>
                  <div className="text-sm text-gray-600">Testlar</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">0%</div>
                  <div className="text-sm text-gray-600">To'g'ri</div>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transition">
                Ro'yxatdan O'tish
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className='ml-8'>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6" />
                EduGames.uz
              </h4>
              <p className="text-gray-400">Interaktiv o'yinlar orqali bilim olish eng samarali usuldir.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Tezkor havolalar</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Biz haqimizda</a></li>
                <li><a href="#" className="hover:text-white transition">Bog'lanish</a></li>
                <li><a href="#" className="hover:text-white transition">Maxfiylik</a></li>
                <li><a href="#" className="hover:text-white transition">Foydalanish shartlari</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Ijtimoiy tarmoqlar</h4>
             
           <div className='flex space-x-5'>
             <div className="group relative w-24 h-10 rounded-full flex items-center justify-center cursor-pointer overflow-hidden">   
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                   <a href='https://t.me/mars_it_school' className="relative z-10 text-white">Instagram</a>
                </div>

                <div className="group relative w-24 h-10 rounded-full flex items-center justify-center cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-blue-700 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                    <a href='https://www.instagram.com/' className="relative z-10 text-white">Telegram</a>
                 </div>

                 <div className="group relative w-24 h-10 rounded-full flex items-center justify-center cursor-pointer overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                     <a href='https://www.youtube.com/' className="relative z-10 text-white">YouTube</a>
                </div>
             </div>

            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 EduGames.uz - Barcha huquqlar himoyalangan</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;