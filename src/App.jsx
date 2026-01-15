import React, { useState, useEffect } from 'react';
import { Users, Clock, Eye, EyeOff } from 'lucide-react';

export default function ImpostorGame() {
  const [screen, setScreen] = useState('setup');
  const [numPlayers, setNumPlayers] = useState(4);
  const [playerNames, setPlayerNames] = useState(['', '', '', '']);
  const [selectedTheme, setSelectedTheme] = useState('animales');
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [impostorIndex, setImpostorIndex] = useState(-1);
  const [secretWord, setSecretWord] = useState('');
  const [timeLeft, setTimeLeft] = useState(180);
  const [showCard, setShowCard] = useState(false);
  const [gameActive, setGameActive] = useState(false);

  const themes = {
    animales: ['Perro', 'Gato', 'Elefante', 'León', 'Jirafa', 'Tigre', 'Oso', 'Mono', 'Pingüino', 'Delfín', 'Águila', 'Serpiente'],
    deportes: ['Fútbol', 'Baloncesto', 'Tenis', 'Natación', 'Voleibol', 'Béisbol', 'Golf', 'Boxeo', 'Ciclismo', 'Surf', 'Esquí', 'Atletismo'],
    muebles: ['Silla', 'Mesa', 'Sofá', 'Cama', 'Armario', 'Escritorio', 'Estantería', 'Cómoda', 'Sillón', 'Mesita', 'Taburete', 'Espejo']
  };

  useEffect(() => {
    let timer;
    if (gameActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setScreen('reveal');
      setGameActive(false);
    }
    return () => clearInterval(timer);
  }, [gameActive, timeLeft]);

  const updatePlayerNames = (newNum) => {
    const num = parseInt(newNum) || 3;
    setNumPlayers(num);
    const newNames = [...playerNames];
    while (newNames.length < num) {
      newNames.push('');
    }
    setPlayerNames(newNames.slice(0, num));
  };

  const updatePlayerName = (index, name) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const startGame = () => {
    const word = themes[selectedTheme][Math.floor(Math.random() * themes[selectedTheme].length)];
    const impostor = Math.floor(Math.random() * numPlayers);
    
    setSecretWord(word);
    setImpostorIndex(impostor);
    setCurrentPlayer(0);
    setScreen('cards');
    setShowCard(false);
  };

  const nextPlayer = () => {
    setShowCard(false);
    if (currentPlayer < numPlayers - 1) {
      setCurrentPlayer(currentPlayer + 1);
    } else {
      setScreen('playing');
      setGameActive(true);
    }
  };

  const resetGame = () => {
    setScreen('setup');
    setCurrentPlayer(0);
    setImpostorIndex(-1);
    setSecretWord('');
    setTimeLeft(180);
    setShowCard(false);
    setGameActive(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (screen === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">El Impostor</h1>
          
          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                <Users size={20} />
                Número de jugadores
              </label>
              <input
                type="number"
                min="3"
                max="12"
                value={numPlayers}
                onChange={(e) => updatePlayerNames(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none text-lg"
              />
            </div>

            <div>
              <label className="text-gray-700 font-semibold mb-3 block">
                Nombres de los jugadores
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {playerNames.map((name, index) => (
                  <input
                    key={index}
                    type="text"
                    placeholder={`Jugador ${index + 1}`}
                    value={name}
                    onChange={(e) => updatePlayerName(index, e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Tema de palabras
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="animales">🐾 Animales</option>
                <option value="deportes">⚽ Deportes</option>
                <option value="muebles">🪑 Muebles</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                <Clock size={20} />
                Tiempo de juego
              </label>
              <select
                value={timeLeft}
                onChange={(e) => setTimeLeft(parseInt(e.target.value))}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="120">2 minutos</option>
                <option value="180">3 minutos</option>
                <option value="300">5 minutos</option>
                <option value="420">7 minutos</option>
              </select>
            </div>

            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Comenzar Juego
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'cards') {
    const isImpostor = currentPlayer === impostorIndex;
    const playerName = playerNames[currentPlayer].trim() || `Jugador ${currentPlayer + 1}`;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {playerName}
            </h2>
            <p className="text-gray-600">
              {currentPlayer + 1} de {numPlayers}
            </p>
          </div>

          {!showCard ? (
            <div className="space-y-6">
              <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-4 text-center">
                <p className="text-yellow-800 font-semibold">
                  ⚠️ Asegúrate de que solo tú puedas ver la pantalla
                </p>
              </div>
              
              <button
                onClick={() => setShowCard(true)}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-6 rounded-xl font-bold text-xl hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <Eye size={24} />
                Ver mi tarjeta
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className={`${isImpostor ? 'bg-red-500' : 'bg-green-500'} rounded-2xl p-8 text-center min-h-48 flex items-center justify-center`}>
                <div>
                  {isImpostor ? (
                    <>
                      <p className="text-white text-3xl font-bold mb-2">🎭</p>
                      <p className="text-white text-2xl font-bold">¡ERES EL IMPOSTOR!</p>
                      <p className="text-white mt-4">No conoces la palabra secreta</p>
                    </>
                  ) : (
                    <>
                      <p className="text-white text-sm font-semibold mb-2">La palabra es:</p>
                      <p className="text-white text-4xl font-bold">{secretWord}</p>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={nextPlayer}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <EyeOff size={20} />
                {currentPlayer < numPlayers - 1 ? 'Siguiente jugador' : 'Comenzar a jugar'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (screen === 'playing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">¡A jugar!</h2>
          
          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl p-8 mb-6">
              <Clock size={48} className="mx-auto mb-4 text-purple-600" />
              <p className="text-6xl font-bold text-gray-800 mb-2">{formatTime(timeLeft)}</p>
              <p className="text-gray-600">Tiempo restante</p>
            </div>

            <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-6 mb-6">
              <p className="text-yellow-800 font-semibold mb-2">📋 Reglas:</p>
              <ul className="text-yellow-800 text-sm text-left space-y-1">
                <li>• Hagan preguntas sobre la palabra</li>
                <li>• El impostor debe intentar pasar desapercibido</li>
                <li>• Al final, voten por quién creen que es el impostor</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setScreen('reveal')}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-red-700 transition-all shadow-lg"
          >
            Revelar impostor
          </button>
        </div>
      </div>
    );
  }

  if (screen === 'reveal') {
    const impostorName = playerNames[impostorIndex].trim() || `Jugador ${impostorIndex + 1}`;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">¡Fin del juego!</h2>
          
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 mb-6">
            <p className="text-white text-5xl mb-4">🎭</p>
            <p className="text-white text-xl font-semibold mb-2">El impostor era:</p>
            <p className="text-white text-4xl font-bold">{impostorName}</p>
          </div>

          <div className="bg-blue-100 border-2 border-blue-400 rounded-xl p-6 mb-6">
            <p className="text-blue-800 font-semibold mb-2">La palabra secreta era:</p>
            <p className="text-blue-900 text-3xl font-bold">{secretWord}</p>
          </div>

          <button
            onClick={resetGame}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
          >
            Jugar otra vez
          </button>
        </div>
      </div>
    );
  }
}