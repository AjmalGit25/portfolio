import { useState, useEffect } from "react";
import { RxCross1 } from "react-icons/rx";
import { SiLeetcode } from "react-icons/si";
import "./AchievementModal.css";

export default function AchievementModal() {
  const [showModal, setShowModal] = useState(true);
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    const timer = setTimeout(() => setShowModal(false), 1000);
    return () => clearTimeout(timer);
  };

  return (
    showModal && (
      <div className={`fixed inset-0 z-60 p-10 bg-black/80 transition-all duration-1000 flex items-center justify-center ${closing ? 'fade-out-background' : 'fade-in-background'}`}>
        {/* Modal Card */}
        <div className={`relative border border-mauve-500/80 text-white rounded-lg shadow-[0px_0px_15px_rgba(100,100,200,1.0)] px-5 py-8 h-100 w-80 bg-linear-to-b from-mauve-800 to-mauve-950 ${closing ? 'fade-out' : 'rise-up'}`}>
          <div className='flex flex-col items-center justify-between gap-5 h-full'>
            <h1 className='text-xl sm:text-2xl font-bold space-x-2'>
              <span>🎉</span>
              <span className='bg-clip-text bg-linear-to-b from-yellow-200 to-yellow-700 text-transparent'>Congratulations!</span>
              <span>🎉</span>
            </h1>
            <h3 className='space-y-3 text-center'>
              <p className='font-serif text-sm tracking-[.15rem]'>MD AJMAL HUSSAIN</p>
              <p className='font-medium bg-clip-text bg-linear-to-b from-yellow-200 to-yellow-700 text-transparent'>Annual Badge 2026!</p>
            </h3>
            <div className='w-full h-full flex items-center justify-center'>
              <img src="./badge-background.png" alt="" className='absolute w-auto h-40' />
              <img src="./300.gif" alt="Badge_200" className="absolute w-auto h-20" onClick={(e) => e.stopPropagation()} />
            </div>
            <span className="text-yellow-200 text-[11px] lg:text-sm font-mono font-bold">
              SOLVING PROBLEMS 300+ DAYS IN 2026
            </span>
          </div>

          {/* Cross button */}
          <span
            onClick={handleClose}
            className="absolute -right-7 -top-4 text-blue-300 border p-1 rounded-full hover:text-mauve-500 transition-colors duration-200 cursor-pointer"
          >
            <RxCross1 size={10} />
          </span>
        </div>
      </div>
    )
  )
}

