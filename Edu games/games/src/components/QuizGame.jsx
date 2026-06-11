import { useState, useEffect } from "react";
import quizData from '../data/quizData'

import { 
  X, 
  Clock, 
  ArrowRight, 
  CheckCircle, 
  XCircle, 
  Trophy, 
  RotateCcw 
} from "lucide-react";

const QuizGame = ({ gameName, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions = quizData[gameName] || quizData['Matematika'];
  const currentQ = questions[currentQuestion];

  useEffect(() => {
    if (showResult || quizCompleted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleTimeUp();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestion, showResult, quizCompleted]);

  const handleTimeUp = () => {
    if (showResult) return;
    
    setSelectedAnswer(null);
    setShowResult(true);
    
    setAnsweredQuestions([...answeredQuestions, {
      question: currentQ.question,
      selectedAnswer: null,
      correctAnswer: currentQ.correct,
      isCorrect: false,
      timedOut: true
    }]);
  };

  const handleAnswerClick = (index) => {
    if (showResult) return;
    
    setSelectedAnswer(index);
    setShowResult(true);
    
    const isCorrect = index === currentQ.correct;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setAnsweredQuestions([...answeredQuestions, {
      question: currentQ.question,
      selectedAnswer: index,
      correctAnswer: currentQ.correct,
      isCorrect,
      timedOut: false
    }]);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(30);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
    setTimeLeft(30);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className="text-center mb-8">
            <div className={`w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center ${
              percentage >= 80 ? 'bg-green-100' : percentage >= 60 ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              <Trophy className={`w-12 h-12 ${
                percentage >= 80 ? 'text-green-600' : percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Test yakunlandi! 🎉</h2>
            <p className="text-gray-600 mb-4">Sizning natijangiz</p>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{score}</div>
                <div className="text-sm text-gray-600">To'g'ri</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-red-600">{questions.length - score}</div>
                <div className="text-sm text-gray-600">Xato</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{percentage}%</div>
                <div className="text-sm text-gray-600">Ball</div>
              </div>
            </div>

            <div className={`inline-block px-6 py-2 rounded-full font-bold ${
              percentage >= 80 ? 'bg-green-100 text-green-700' :
              percentage >= 60 ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {percentage >= 80 ? '🌟 A\'lo!' : percentage >= 60 ? '👍 Yaxshi!' : '📚 Ko\'proq mashq qiling!'}
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <h3 className="font-bold text-gray-900 mb-3 text-lg">📋 Batafsil Natijalar:</h3>
            {answeredQuestions.map((item, idx) => (
              <div key={idx} className={`p-4 rounded-lg border-2 ${
                item.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-start gap-3">
                  {item.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-2">
                      {idx + 1}. {item.question}
                    </p>
                    {item.timedOut ? (
                      <p className="text-sm text-orange-600 font-medium">
                        ⏱️ Vaqt tugadi! To'g'ri javob: <span className="font-bold text-green-600">
                          {questions[idx].options[item.correctAnswer]}
                        </span>
                      </p>
                    ) : !item.isCorrect && (
                      <div className="text-sm space-y-1">
                        <p className="text-red-600">
                          ❌ Sizning javobingiz: <span className="font-bold">
                            {questions[idx].options[item.selectedAnswer]}
                          </span>
                        </p>
                        <p className="text-green-600">
                          ✅ To'g'ri javob: <span className="font-bold">
                            {questions[idx].options[item.correctAnswer]}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleRestart}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl font-bold hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Qayta Boshlash
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-gray-700 transition"
            >
              Yopish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{gameName}</h3>
            <p className="text-gray-600">Savol {currentQuestion + 1} / {questions.length}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Jarayon</span>
            <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-xl border-2 border-orange-200">
          <span className="font-medium text-gray-700 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Qolgan vaqt:
          </span>
          <span className={`text-3xl font-bold ${timeLeft <= 10 ? 'text-red-600 animate-pulse' : 'text-orange-600'}`}>
            {timeLeft}s
          </span>
        </div>

        <div className="mb-8">
          <h4 className="text-2xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            {currentQ.question}
          </h4>
          
          <div className="space-y-3">
            {currentQ.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQ.correct;
              const showCorrect = showResult && isCorrect;
              const showWrong = showResult && isSelected && !isCorrect;
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  disabled={showResult}
                  className={`w-full p-5 rounded-xl text-left font-medium transition-all duration-200 ${
                    showCorrect ? 'bg-green-500 text-white ring-4 ring-green-200 scale-105' :
                    showWrong ? 'bg-red-500 text-white ring-4 ring-red-200' :
                    isSelected ? 'bg-blue-100 border-2 border-blue-500' :
                    'bg-gray-50 hover:bg-gray-100 border-2 border-gray-200'
                  } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-[1.02] active:scale-95'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg">{option}</span>
                    {showCorrect && <CheckCircle className="w-7 h-7 animate-bounce" />}
                    {showWrong && <XCircle className="w-7 h-7" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {showResult && (
          <button
            onClick={handleNextQuestion}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            {currentQuestion < questions.length - 1 ? 'Keyingi Savol' : 'Testni Yakunlash'}
            <ArrowRight className="w-6 h-6" />
          </button>
        )}

        <div className="mt-6 flex items-center justify-between bg-blue-50 p-4 rounded-lg">
          <p className="text-gray-700 font-medium">
            Hozirgi ball:
          </p>
          <p className="text-2xl font-bold text-blue-600">
            {score} / {questions.length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuizGame;