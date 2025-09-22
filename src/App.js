import React from 'react';
 
// --- Data for the game cards ---
const gamesData = [
  {
    "id": 1,
    "title": "Escape The Lava",
    "gameType": "Solo/Team",
    "playerOption": "1 to 6",
    "imageUrl": "/escapeTheLava.jpg",
    "hoverColor": "#ff7f50" // Coral/Orange
  },
  {
    "id": 2,
    "title": "Find The Color",
    "gameType": "Competition",
    "playerOption": "1 to 6",
    "imageUrl": "/findTheColor.jpg",
    "hoverColor": "#00ffff" // Cyan
  },
  {
    "id": 3,
    "title": "Red Light Green Light",
    "gameType": "Competition",
    "playerOption": "1 to 4",
    "imageUrl": "/redLightGreenLight.jpg",
    "hoverColor": "#32cd32" // LimeGreen
  },
  {
    "id": 4,
    "title": "Sharp Shooter",
    "gameType": "Competition",
    "playerOption": "1 to 4",
    "imageUrl": "/sharpShooter.jpg",
    "hoverColor": "#9370db" // MediumPurple
  }
];
 
// --- Reusable Game Card Component ---
const GameCard = ({ game }) => {
  const cardStyle = {
    '--hover-color': game.hoverColor
  };
 
  return (
    <div className="game-card" style={cardStyle}>
      <img 
        src={process.env.PUBLIC_URL + game.imageUrl} 
        alt={game.title}
        className="game-card-image"
        onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x400/0D0F18/FFFFFF?text=Image+Error'; }}
      />
      <div className="game-card-overlay"></div>
      <div className="game-card-content">
        <h3 className="game-card-title">{game.title}</h3>
        <div className="game-card-details">
          <p>{game.gameType}</p>
          <div className="player-info">
            <svg xmlns="http://www.w3.org/2000/svg" className="player-icon" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
            <span>{game.playerOption}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
 
 
// --- Main App Component ---
export default function App() {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;600&display=swap');
 
          .app-container {
            font-family: 'Rajdhani', sans-serif;
            background-color: #0D0F18;
            color: #E5E7EB;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 2rem;
            box-sizing: border-box;
          }
 
          .main-wrapper {
            width: 100%;
            max-width: 80rem; /* max-w-7xl */
            margin: 0 auto;
          }
 
          .app-header {
            text-align: center;
            margin-bottom: 3rem;
          }
 
          .app-title {
            font-family: 'Orbitron', sans-serif;
            font-size: 3.75rem; /* text-6xl */
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: #00ffff; /* cyan-400 */
          }
 
          .app-subtitle {
            margin-top: 0.5rem;
            font-size: 1.125rem; /* text-lg */
            color: #9CA3AF; /* gray-400 */
            max-width: 42rem; /* max-w-2xl */
            margin-left: auto;
            margin-right: auto;
          }
 
          .games-container-wrapper {
              position: relative;
          }
 
          .games-container-glow {
              position: absolute;
              inset: -0.5rem;
              background: linear-gradient(to right, #a855f7, #22d3ee);
              border-radius: 0.5rem;
              filter: blur(1.5rem);
              opacity: 0.2;
              z-index: 0;
          }
 
          .games-container {
            position: relative;
            display: flex;
            gap: 1.5rem; /* space-x-6 */
            overflow-x: auto;
            padding: 1.5rem;
            scroll-snap-type: x mandatory;
          }
 
          /* Custom Scrollbar */
          .games-container::-webkit-scrollbar { height: 8px; }
          .games-container::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
          .games-container::-webkit-scrollbar-thumb { background: rgba(0, 255, 255, 0.5); border-radius: 10px; }
          .games-container::-webkit-scrollbar-thumb:hover { background: rgba(0, 255, 255, 0.8); }
 
          .scroll-indicator {
            flex-shrink: 0;
            width: 6rem;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0.5;
          }
          .scroll-indicator svg {
            width: 3rem; /* h-12 w-12 */
            height: 3rem;
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            color: white;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
          }
 
          /* Game Card */
          .game-card {
            position: relative;
            flex-shrink: 0;
            width: 34rem; /* w-96 */
            height: 20rem; /* h-96 */
            border-radius: 1rem; /* rounded-2xl */
            overflow: hidden;
            border: 2px solid transparent;
            transition: all 0.3s ease-in-out;
            transform: scale(1);
            cursor: pointer;
            scroll-snap-align: center;
          }
          .game-card:hover {
            transform: scale(1.05);
            border-color: var(--hover-color);
          }
          .game-card-image {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: contain;
            transition: transform 0.5s ease;
          }
          .game-card:hover .game-card-image {
            transform: scale(1.1);
          }
          .game-card-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.5), transparent);
          }
          .game-card-content {
            position: absolute;
            bottom: 0;
            left: 0;
            padding: 1.5rem;
            color: white;
            width: 100%;
            box-sizing: border-box;
          }
          .game-card-title {
            font-size: 1.5rem; /* text-2xl */
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
          }
          .game-card-details {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 0.5rem;
            opacity: 0.8;
            font-size: 0.875rem; /* text-sm */
          }
          .player-info {
            display: flex;
            align-items: center;
            gap: 0.5rem; /* space-x-2 */
          }
          .player-icon {
            height: 1.25rem; /* h-5 */
            width: 1.25rem; /* w-5 */
          }
 
          /* Responsive styles */
          @media (max-width: 640px) {
            .app-title { font-size: 2.25rem; } /* text-4xl */
            .app-subtitle { font-size: 1rem; }
            .game-card { width: 20rem; height: 20rem; }
          }
        `}
      </style>
 
      <div className="app-container">
        <div className="main-wrapper">
          <header className="app-header">
            <h1 className="app-title">
              Select Your Game
            </h1>
            <p className="app-subtitle">
              Choose your next challenge. Compete, collaborate, and conquer.
            </p>
          </header>
 
          <div className="games-container-wrapper">
            <div className="games-container-glow"></div>
            <div className="games-container">
              {gamesData.map(game => (
                <GameCard key={game.id} game={game} />
              ))}
              <div className="scroll-indicator">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
 
        </div>
      </div>
    </>
  );
}
 