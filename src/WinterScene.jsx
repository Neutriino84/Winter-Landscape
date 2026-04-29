import Snowfall from "react-cinematic-snow";
import Stars from "./Stars";
import "./WinterScene.css";
import Aurora from "./Aurora";

export default function WinterScene() {
  return (
   
    <div className="winter-container">
   
    {/* 1. ELÄVÄT REVONTULET - sijoitetaan taustalle */}
      <Aurora />

      {/* TÄHDET */}
      <Stars />

      {/* KUUN SIRPPI */}
<div className="moon-container">
  <svg width="100" height="100" viewBox="0 0 100 100">
    <defs>
      <filter id="moon-glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <path 
      d="M60 20 A35 35 0 1 0 60 80 A25 25 0 1 1 60 20 Z" 
      fill="#fffce0" 
      filter="url(#moon-glow)"
    />
  </svg>
</div>

      {/* JÄÄTYNYT JÄRVI */}
      <div className="frozen-lake"></div>
<div className="tykkylumi-forest"></div>
{/* LUMIPENKKA VASEMMALLE */}
<div className="lake-snow-left"></div>

{/* LUMIPENKKA OIKEALLE */}
<div className="lake-snow-right"></div>




      {/* LUMISADE */}
      <Snowfall
        density={600}
        speed={1.2}
        wind={0.3}
        className="snowfall-layer"
      />

      {/* KESKILUMI */}
      <div className="snow-ground">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 60 Q 50 20 100 60 L 100 100 L 0 100 Z" fill="white" />
        </svg>
      </div>

      {/* VASEN LUMI */}
      <div className="snow-side-left">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 L0 40 Q 40 60 100 80 L100 100 Z" fill="white" />
        </svg>
      </div>

      {/* OIKEA LUMI */}
      <div className="snow-side-right">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 80 Q 60 60 100 40 L100 100 L0 100 Z" fill="white" />
        </svg>
      </div>

    </div>
  );
}
