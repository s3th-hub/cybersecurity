
import React from 'react';
import Presentation from './components/Presentation';
import { SLIDES_DATA } from './constants';

function App() {
  return (
    <main className="flex flex-col items-center justify-center w-full min-h-screen bg-gray-800 p-2 sm:p-4 font-sans">
      <div className="w-full max-w-6xl aspect-[16/9] shadow-2xl rounded-lg overflow-hidden bg-black">
        <Presentation slides={SLIDES_DATA} />
      </div>
       <footer className="text-center text-sm text-gray-400 mt-4">
        <p>Use left/right arrow keys to navigate</p>
      </footer>
    </main>
  );
}

export default App;
