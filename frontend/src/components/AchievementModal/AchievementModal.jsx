import { useState, useEffect } from "react";
import { RxCross1 } from "react-icons/rx";
import { SiLeetcode } from "react-icons/si";
import "./AchievementModal.css";

export default function AchievementModal() {

  const [showModal, setShowModal] = useState(true);

  return (
    showModal && (
      <div className='fixed inset-0 z-60 p-10 bg-black/50 transition-all duration-1000 flex items-center justify-center fade-background'>
        {/* Modal Card */}
        <div className='relative border border-mauve-500/80 text-white rounded-lg shadow-[0px_0px_15px_rgba(100,100,200,1.0)] px-5 py-8 h-100 w-80 bg-linear-to-b from-mauve-800 to-mauve-950 rise-up'>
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
            <span className="text-yellow-200 text-[11px] md:text-sm font-mono font-bold">
              SOLVING PROBLEMS 300+ DAYS IN 2026
            </span>
          </div>

          {/* Cross button */}
          <span className="absolute -right-7 -top-4 text-blue-300 border p-1 rounded-full hover:text-mauve-500 transition-colors duration-200 cursor-pointer"
            onClick={() => {
              // Close the modal when the cross button is clicked
              setShowModal(false);
            }}
          >
            <RxCross1 size={10} />
          </span>
        </div>
      </div>
    )
  )
}


// export default function AchievementModal() {
//   return (
//     <main className="fixed inset-0 z-60 p-10 bg-black/50 flex items-center justify-center text-white">

//       {/* SVG turbulence filter */}
//       <svg className="absolute h-0 w-0">
//         <defs>
//           <filter
//             id="turbulent-displace"
//             colorInterpolationFilters="sRGB"
//             x="-20%"
//             y="-20%"
//             width="140%"
//             height="140%"
//           >
//             <feTurbulence
//               type="turbulence"
//               baseFrequency="0.02"
//               numOctaves="10"
//               result="noise1"
//               seed="1"
//             />
//             <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
//               <animate
//                 attributeName="dy"
//                 values="700; 0"
//                 dur="6s"
//                 repeatCount="indefinite"
//                 calcMode="linear"
//               />
//             </feOffset>

//             <feTurbulence
//               type="turbulence"
//               baseFrequency="0.02"
//               numOctaves="10"
//               result="noise2"
//               seed="1"
//             />
//             <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
//               <animate
//                 attributeName="dy"
//                 values="0; -700"
//                 dur="6s"
//                 repeatCount="indefinite"
//                 calcMode="linear"
//               />
//             </feOffset>

//             <feTurbulence
//               type="turbulence"
//               baseFrequency="0.02"
//               numOctaves="10"
//               result="noise1"
//               seed="2"
//             />
//             <feOffset in="noise1" dx="0" dy="0" result="offsetNoise3">
//               <animate
//                 attributeName="dx"
//                 values="490; 0"
//                 dur="6s"
//                 repeatCount="indefinite"
//                 calcMode="linear"
//               />
//             </feOffset>

//             <feTurbulence
//               type="turbulence"
//               baseFrequency="0.02"
//               numOctaves="10"
//               result="noise2"
//               seed="2"
//             />
//             <feOffset in="noise2" dx="0" dy="0" result="offsetNoise4">
//               <animate
//                 attributeName="dx"
//                 values="0; -490"
//                 dur="6s"
//                 repeatCount="indefinite"
//                 calcMode="linear"
//               />
//             </feOffset>

//             <feComposite
//               in="offsetNoise1"
//               in2="offsetNoise2"
//               result="part1"
//             />
//             <feComposite
//               in="offsetNoise3"
//               in2="offsetNoise4"
//               result="part2"
//             />
//             <feBlend
//               in="part1"
//               in2="part2"
//               mode="color-dodge"
//               result="combinedNoise"
//             />

//             <feDisplacementMap
//               in="SourceGraphic"
//               in2="combinedNoise"
//               scale="30"
//               xChannelSelector="R"
//               yChannelSelector="B"
//             />
//           </filter>
//         </defs>
//       </svg>

//       {/* Electric card */}
//       <div
//         className="relative rounded-[24px] p-[2px]"
//         style={{
//           background: `
//             linear-gradient(-30deg, var(--gradient-color), transparent, var(--gradient-color)),
//             linear-gradient(to bottom, var(--color-neutral-900), var(--color-neutral-900))
//           `,
//         }}
//       >
//         {/* Inner container */}
//         <div className="relative">

//           {/* Outer border */}
//           <div className="rounded-3xl border-2 border-blue-300 pb-1 pr-1">

//             {/* Main card */}
//             <div
//               className="relative -ml-1 -mt-1 h-[500px] w-[350px] rounded-[24px] border-2 border-[var(--electric-border-color)]"
//               style={{ filter: "url(#turbulent-displace)" }}
//             />
//           </div>

//           {/* Glow layers */}
//           <div className="absolute inset-0 rounded-[24px] border-2 border-[rgba(221,132,72,0.6)] blur-[1px]" />

//           <div className="absolute inset-0 rounded-[24px] border-2 border-[var(--electric-light-color)] blur-[4px]" />
//         </div>

//         {/* Overlay effects */}
//         <div
//           className="pointer-events-none absolute inset-0 scale-110 rounded-[24px] mix-blend-overlay blur-[16px]"
//           style={{
//             background: "linear-gradient(-30deg, white, transparent 30%, transparent 70%, white)",
//           }}
//         />

//         <div
//           className="pointer-events-none absolute inset-0 scale-110 rounded-[24px] opacity-50 mix-blend-overlay blur-[16px]"
//           style={{
//             background: "linear-gradient(-30deg, white, transparent 30%, transparent 70%, white)",
//           }}
//         />

//         {/* Background glow */}
//         <div
//           className="pointer-events-none absolute inset-0 -z-10 scale-110 rounded-[24px] opacity-30 blur-[32px]"
//           style={{
//             background: "linear-gradient(-30deg, var(--electric-light-color), transparent, var(--electric-border-color))",
//           }}
//         />

//         {/* Card content */}
//         <div className="absolute inset-0 flex h-full w-full flex-col">

//           {/* Top content */}
//           <div className="flex h-full flex-col p-12 pb-4">

//             {/* Glass label */}
//             <div className="scrollbar-glass relative w-fit rounded-[14px] bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm font-bold uppercase text-[rgba(255,255,255,0.8)] transition-colors duration-300 hover:bg-[rgba(255,255,255,0.08)]">
//               Dramatic
//             </div>

//             <p className="mt-auto text-4xl font-medium">
//               Electric Border
//             </p>
//           </div>

//           {/* Divider */}
//           <hr
//             className="mt-auto h-px border-0 opacity-10"
//             style={{
//               backgroundColor: "currentColor",
//               maskImage: "linear-gradient(to right, transparent, black, transparent)",
//             }}
//           />

//           {/* Bottom content */}
//           <div className="flex flex-col p-12 pt-4">
//             <p className="opacity-50">
//               In case you'd like to emphasize something very dramatically.
//             </p>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
