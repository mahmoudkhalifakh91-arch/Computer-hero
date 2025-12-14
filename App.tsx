import React, { useState, useEffect } from 'react';
import { Category, ComputerPart } from './types';
import { INITIAL_PARTS } from './constants';
import { PartCard } from './components/PartCard';
import { CategoryBin } from './components/CategoryBin';
import { getExplanation } from './services/geminiService';
import { RefreshCw, Trophy, BookOpen, Star, ArrowLeft, Play, Power, Monitor } from 'lucide-react';

const App: React.FC = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [showExit, setShowExit] = useState(false);

  const [level, setLevel] = useState(1);
  const [items, setItems] = useState<ComputerPart[]>([]);
  const [completedItems, setCompletedItems] = useState<ComputerPart[]>([]);
  const [selectedItem, setSelectedItem] = useState<ComputerPart | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ message: string; description?: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [errorCategory, setErrorCategory] = useState<Category | null>(null);

  const MAX_LEVEL = 3;

  // Load level items
  useEffect(() => {
    if (gameStarted) {
      loadLevel(level);
    }
  }, [level, gameStarted]);

  const loadLevel = (lvl: number) => {
    let levelItems: ComputerPart[] = [];
    // Simple logic: Divide the INITIAL_PARTS array into chunks
    if (lvl === 1) levelItems = INITIAL_PARTS.slice(0, 5);
    else if (lvl === 2) levelItems = INITIAL_PARTS.slice(5, 10);
    else if (lvl === 3) levelItems = INITIAL_PARTS.slice(10, 16);

    // Shuffle current level items
    setItems(levelItems.sort(() => Math.random() - 0.5));
    setSelectedItem(null);
    setFeedback({ message: `المستوى ${lvl}: هيا بنا نبدأ!`, type: 'info' });
    setAiExplanation(null);
    setErrorCategory(null);
  };

  const handleStartGame = () => {
    setGameStarted(true);
    setShowExit(false);
    setLevel(1);
    setScore(0);
    setCompletedItems([]);
  };

  const handleExitGame = () => {
    setShowExit(true);
    setGameStarted(false);
  };

  const restartGame = () => {
    setScore(0);
    setCompletedItems([]);
    setLevel(1);
    loadLevel(1);
  };

  const nextLevel = () => {
    if (level < MAX_LEVEL) {
      setLevel(prev => prev + 1);
    }
  };

  const handleSelect = (part: ComputerPart) => {
    setSelectedItem(part);
    setFeedback({ message: `أين يجب أن نضع ${part.name}؟`, type: 'info' });
    setAiExplanation(null);
    setErrorCategory(null);
  };

  const handleDrop = async (category: Category) => {
    if (!selectedItem) return;

    if (selectedItem.category === category) {
      // Correct
      setScore(prev => prev + 10);
      setFeedback({ 
        message: `إجابة صحيحة! ${selectedItem.name}`, 
        description: selectedItem.description,
        type: 'success' 
      });
      
      // Move from items to completed
      const newItem = selectedItem;
      setItems(prev => prev.filter(i => i.id !== newItem.id));
      setCompletedItems(prev => [newItem, ...prev]);
      setSelectedItem(null);
      setErrorCategory(null);

      // Trigger AI Explanation
      setLoadingAi(true);
      const explanation = await getExplanation(newItem.name, category);
      setAiExplanation(explanation);
      setLoadingAi(false);

    } else {
      // Incorrect
      setScore(prev => Math.max(0, prev - 2));
      setFeedback({ message: 'حاول مرة أخرى! فكر في وظيفة هذا الجزء.', type: 'error' });
      
      // Flash Error on the clicked category
      setErrorCategory(category);
      setTimeout(() => setErrorCategory(null), 800); // 800ms flash duration
    }
  };

  const isLevelComplete = items.length === 0;
  const isGameComplete = isLevelComplete && level === MAX_LEVEL;

  // --- Start Screen ---
  if (!gameStarted && !showExit) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-violet-800 flex flex-col items-center justify-center p-4 font-sans text-white">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl max-w-md w-full text-center animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-6 shadow-lg animate-bounce delay-300">
            <Monitor size={48} className="text-indigo-600" />
          </div>
          
          <h1 className="text-4xl font-black mb-2 text-white drop-shadow-md">بطل الحاسب الآلي</h1>
          <p className="text-indigo-100 mb-8 text-lg font-medium">تعلم، العب، واكتشف مكونات جهازك!</p>
          
          <div className="space-y-4">
            <button 
              onClick={handleStartGame}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-yellow-900 text-xl font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              <Play size={24} fill="currentColor" />
              ابدأ اللعبة
            </button>
            
            <button 
              onClick={handleExitGame}
              className="w-full bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white text-lg font-bold py-3 px-6 rounded-xl transition hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              <Power size={20} />
              خروج من اللعبة
            </button>
          </div>
        </div>
        
        <p className="mt-8 text-indigo-200 text-sm opacity-60">تطبيق تعليمي تفاعلي</p>
      </div>
    );
  }

  // --- Exit Screen ---
  if (showExit) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 font-sans text-white text-center">
        <div className="animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full mb-6">
            <Power size={40} className="text-red-400" />
          </div>
          <h1 className="text-3xl font-bold mb-4">إلى اللقاء!</h1>
          <p className="text-slate-400 mb-8 max-w-xs mx-auto">نتمنى أن تكون قد استمتعت وتعلمت شيئاً جديداً اليوم.</p>
          
          <button 
            onClick={() => setShowExit(false)}
            className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-2 mx-auto transition-colors"
          >
            <ArrowLeft size={20} />
            العودة للقائمة الرئيسية
          </button>
        </div>
      </div>
    );
  }

  // --- Main Game UI ---
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-10 font-sans animate-in fade-in">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-sm">
               <BookOpen size={24} />
             </div>
             <div>
               <h1 className="text-xl font-bold text-indigo-900">بطل الحاسب الآلي</h1>
               <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">المستوى {level} من {MAX_LEVEL}</span>
               </div>
             </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-1.5 rounded-full font-bold flex items-center gap-2 shadow-sm">
               <Trophy size={18} className="text-yellow-500 fill-yellow-500" />
               <span>{score}</span>
             </div>
             <button 
               onClick={handleExitGame}
               className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
               title="خروج"
             >
               <Power size={20} />
             </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-6 space-y-6">
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
           <div 
             className="bg-indigo-500 h-full transition-all duration-500 ease-out"
             style={{ width: `${(completedItems.length / INITIAL_PARTS.length) * 100}%` }}
           ></div>
        </div>

        {/* Feedback Section */}
        <div className="text-center space-y-4 min-h-[100px]">
            {feedback && (
              <div className={`
                inline-block px-8 py-4 rounded-2xl text-lg shadow-sm transition-all duration-300 max-w-2xl w-full relative
                ${feedback.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 
                  feedback.type === 'error' ? 'bg-red-50 text-red-800 border border-red-200' : 
                  'bg-blue-50 text-blue-800 border border-blue-200'}
              `}>
                <div className="font-bold text-xl mb-1">{feedback.message}</div>
                {feedback.description && (
                  <div className="text-base font-normal opacity-90 mt-1">
                    {feedback.description}
                  </div>
                )}
              </div>
            )}
            
            {/* AI Explanation Box */}
            {(aiExplanation || loadingAi) && (
              <div className="max-w-3xl mx-auto mt-4 bg-white border border-indigo-100 rounded-xl p-6 shadow-sm relative overflow-hidden text-right animate-in fade-in slide-in-from-bottom-2">
                 <div className="absolute top-0 left-0 p-2 bg-indigo-50 rounded-br-xl">
                    <span className="text-xs font-bold text-indigo-600 px-2 flex items-center gap-1">
                      <Star size={12} fill="currentColor" /> معلومة ذكية
                    </span>
                 </div>
                 {loadingAi ? (
                   <div className="flex items-center justify-center gap-2 text-indigo-400 py-2">
                     <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                     <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75"></span>
                     <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></span>
                     <span className="text-sm">جاري جلب معلومة ممتعة...</span>
                   </div>
                 ) : (
                   <div className="text-indigo-900 leading-relaxed whitespace-pre-line text-lg">
                     {aiExplanation}
                   </div>
                 )}
              </div>
            )}
        </div>

        {/* Level Complete / Game Complete Screens */}
        {isLevelComplete && (
           <div className="bg-white rounded-3xl p-8 text-center shadow-lg border-2 border-indigo-100 animate-in fade-in zoom-in duration-300 my-8">
             {isGameComplete ? (
                <>
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-yellow-100 text-yellow-500 rounded-full mb-6 ring-8 ring-yellow-50">
                    <Trophy size={48} fill="currentColor" />
                  </div>
                  <h2 className="text-3xl font-black text-indigo-900 mb-4">مبروك يا بطل! 🏆</h2>
                  <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
                    لقد أتممت جميع المستويات بنجاح وأصبحت خبيراً في مكونات الحاسب الآلي.
                  </p>
                  <button 
                    onClick={restartGame}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold text-lg transition-transform hover:scale-105 shadow-lg shadow-indigo-200 ml-4"
                  >
                    لعب مرة أخرى
                  </button>
                  <button 
                    onClick={handleExitGame}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-8 py-3 rounded-full font-bold text-lg transition-transform hover:scale-105"
                  >
                    خروج
                  </button>
                </>
             ) : (
                <>
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-4">
                    <Star size={40} fill="currentColor" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">أحسنت! اكتمل المستوى {level}</h2>
                  <p className="text-slate-500 mb-6">أنت مستعد للتحدي التالي بمكونات جديدة.</p>
                  <button 
                    onClick={nextLevel}
                    className="group bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold text-lg transition-all hover:pr-6 flex items-center gap-2 mx-auto"
                  >
                    <span>المستوى التالي</span>
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  </button>
                </>
             )}
           </div>
        )}

        {!isLevelComplete && (
          <>
            {/* Draggable Items Area */}
            <div className="bg-indigo-50/50 rounded-3xl p-6 min-h-[200px] border-2 border-dashed border-indigo-200 transition-all">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider">اسحب المكونات من هنا</h3>
                  <span className="text-xs font-bold bg-indigo-100 text-indigo-600 px-2 py-1 rounded">باقي {items.length} عناصر</span>
               </div>
               
               <div className="flex flex-wrap justify-center items-center gap-3">
                   {items.map((part) => (
                     <PartCard 
                       key={part.id} 
                       part={part} 
                       isSelected={selectedItem?.id === part.id}
                       onSelect={handleSelect}
                     />
                   ))}
               </div>
            </div>

            {/* Drop Zones */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CategoryBin 
                category={Category.INPUT} 
                onDrop={handleDrop} 
                isActive={!!selectedItem}
                isOver={false}
                isError={errorCategory === Category.INPUT}
              />
              <CategoryBin 
                category={Category.PROCESSING_STORAGE} 
                onDrop={handleDrop}
                isActive={!!selectedItem}
                isOver={false}
                isError={errorCategory === Category.PROCESSING_STORAGE}
              />
              <CategoryBin 
                category={Category.OUTPUT} 
                onDrop={handleDrop} 
                isActive={!!selectedItem}
                isOver={false}
                isError={errorCategory === Category.OUTPUT}
              />
            </div>
          </>
        )}

        {/* Footer History */}
        {completedItems.length > 0 && (
          <div className="mt-12 border-t border-slate-200 pt-8 pb-8">
             <h3 className="text-lg font-bold text-slate-700 mb-4 px-2 flex items-center gap-2">
               <BookOpen size={18} /> سجل التعلم:
             </h3>
             <div className="flex flex-wrap gap-3">
               {completedItems.map(item => (
                 <div key={item.id} className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2 text-sm text-slate-600 animate-in fade-in zoom-in duration-300">
                    <span className={`w-2 h-2 rounded-full ${
                      item.category === Category.INPUT ? 'bg-blue-400' : 
                      item.category === Category.OUTPUT ? 'bg-green-400' : 'bg-purple-400'
                    }`}></span>
                    <span className="font-bold">{item.name}</span>
                 </div>
               ))}
             </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;