import React, { useState } from 'react';
import { Users, Eye, PlayCircle, RotateCcw, UserPlus, ArrowRight, UserMinus, Trash2 } from 'lucide-react';

export default function SpyGame() {
  const [gameState, setGameState] = useState('playerCount');
  const [numPlayers, setNumPlayers] = useState('');
  const [numSpies, setNumSpies] = useState('1');
  const [players, setPlayers] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState({ name: '', words: ['', '', ''] });
  const [selectedWord, setSelectedWord] = useState('');
  const [spyIndices, setSpyIndices] = useState([]);
  const [currentRevealIndex, setCurrentRevealIndex] = useState(0);
  const [showingWord, setShowingWord] = useState(false);
  const [numNewPlayers, setNumNewPlayers] = useState('');
  const [newPlayersAdded, setNewPlayersAdded] = useState(0);

  const setPlayerCount = () => {
    const numP = parseInt(numPlayers);
    const numS = parseInt(numSpies);
    
    if (numP < 3 || numP > 30) {
      alert('Por favor ingresa entre 3 y 30 jugadores');
      return;
    }
    
    if (numS < 1 || numS >= numP) {
      alert('La cantidad de espías debe ser al menos 1 y menor que la cantidad de jugadores');
      return;
    }
    
    setGameState('setup');
  };

  const addPlayer = () => {
    const validWords = currentPlayer.words.filter(w => w.trim());
    
    if (currentPlayer.name.trim() && validWords.length > 0) {
      setPlayers([...players, { 
        name: currentPlayer.name.trim(), 
        words: validWords.map(w => w.trim())
      }]);
      setCurrentPlayer({ name: '', words: ['', '', ''] });
    } else if (!currentPlayer.name.trim()) {
      alert('Por favor ingresa el nombre del jugador');
    } else {
      alert('Por favor ingresa al menos una palabra');
    }
  };

  const startGame = () => {
    const expectedPlayers = parseInt(numPlayers);
    if (players.length < expectedPlayers) {
      alert(`¡Faltan ${expectedPlayers - players.length} jugadores por agregar!`);
      return;
    }

    const allWords = players.flatMap(p => p.words);
    const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
    
    const numS = parseInt(numSpies);
    const spyIndexes = [];
    const availableIndices = [...Array(players.length).keys()];
    
    for (let i = 0; i < numS; i++) {
      const randomIndex = Math.floor(Math.random() * availableIndices.length);
      spyIndexes.push(availableIndices[randomIndex]);
      availableIndices.splice(randomIndex, 1);
    }
    
    setSelectedWord(randomWord);
    setSpyIndices(spyIndexes);
    setGameState('playing');
    setCurrentRevealIndex(0);
    setShowingWord(false);
  };

  const resetGame = () => {
    setGameState('playerCount');
    setNumPlayers('');
    setNumSpies('1');
    setPlayers([]);
    setCurrentPlayer({ name: '', words: ['', '', ''] });
    setSelectedWord('');
    setSpyIndices([]);
    setCurrentRevealIndex(0);
    setShowingWord(false);
  };

  const newRound = () => {
    const allWords = players.flatMap(p => p.words);
    const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
    
    const numS = parseInt(numSpies);
    const spyIndexes = [];
    const availableIndices = [...Array(players.length).keys()];
    
    for (let i = 0; i < numS; i++) {
      const randomIndex = Math.floor(Math.random() * availableIndices.length);
      spyIndexes.push(availableIndices[randomIndex]);
      availableIndices.splice(randomIndex, 1);
    }
    
    setSelectedWord(randomWord);
    setSpyIndices(spyIndexes);
    setGameState('playing');
    setCurrentRevealIndex(0);
    setShowingWord(false);
  };

  const handleRevealClick = () => {
    if (!showingWord) {
      setShowingWord(true);
    } else {
      if (currentRevealIndex < players.length - 1) {
        setCurrentRevealIndex(currentRevealIndex + 1);
        setShowingWord(false);
      } else {
        setGameState('freePlay');
      }
    }
  };

  const removePlayer = (index) => {
    const newPlayers = players.filter((_, idx) => idx !== index);
    setPlayers(newPlayers);
  };

  const addNewPlayer = () => {
    const validWords = currentPlayer.words.filter(w => w.trim());
    
    if (currentPlayer.name.trim() && validWords.length > 0) {
      setPlayers([...players, { 
        name: currentPlayer.name.trim(), 
        words: validWords.map(w => w.trim())
      }]);
      setCurrentPlayer({ name: '', words: ['', '', ''] });
      setNewPlayersAdded(newPlayersAdded + 1);
      
      if (newPlayersAdded + 1 >= parseInt(numNewPlayers)) {
        setGameState('freePlay');
        setNumNewPlayers('');
      }
    } else if (!currentPlayer.name.trim()) {
      alert('Por favor ingresa el nombre del jugador');
    } else {
      alert('Por favor ingresa al menos una palabra');
    }
  };

  // Pantalla de cantidad de jugadores
  if (gameState === 'playerCount') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center gap-3 mb-6 justify-center">
              <Users className="w-10 h-10 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-800">Juego del Espía</h1>
            </div>

            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm text-gray-700">
                <strong>Bienvenidos!</strong> Un juego donde todos ven la misma palabra secreta, 
                excepto los espías que deben adivinarla escuchando las pistas.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  ¿Cuántos jugadores van a participar?
                </label>
                <input
                  type="number"
                  min="3"
                  max="30"
                  placeholder="Mínimo 3 jugadores"
                  value={numPlayers}
                  onChange={(e) => setNumPlayers(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-lg text-center font-bold"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  ¿Cuántos espías/impostores?
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  placeholder="Mínimo 1 espía"
                  value={numSpies}
                  onChange={(e) => setNumSpies(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && setPlayerCount()}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-lg text-center font-bold"
                />
              </div>

              <button
                onClick={setPlayerCount}
                className="w-full bg-purple-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition flex items-center justify-center gap-2"
              >
                Continuar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 text-center text-sm text-gray-500">
              Recomendado: 4-8 jugadores • 1-2 espías
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de configuración
  if (gameState === 'setup') {
    const expectedPlayers = parseInt(numPlayers);
    const canStart = players.length === expectedPlayers;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-purple-600" />
                <h1 className="text-3xl font-bold text-gray-800">Configurar Jugadores</h1>
              </div>
              <div className="text-sm font-semibold text-gray-600 bg-purple-100 px-4 py-2 rounded-lg">
                {players.length}/{expectedPlayers} jugadores • {numSpies} espía{parseInt(numSpies) > 1 ? 's' : ''}
              </div>
            </div>

            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm text-gray-700">
                <strong>Instrucciones:</strong> Cada jugador debe agregar su nombre y hasta 3 palabras. 
                Puedes dejar palabras en blanco si quieres. Una palabra será elegida al azar para el juego.
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Nombre del jugador"
                value={currentPlayer.name}
                onChange={(e) => setCurrentPlayer({ ...currentPlayer, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map(i => (
                  <input
                    key={i}
                    type="text"
                    placeholder={`Palabra ${i + 1} (opcional)`}
                    value={currentPlayer.words[i]}
                    onChange={(e) => {
                      const newWords = [...currentPlayer.words];
                      newWords[i] = e.target.value;
                      setCurrentPlayer({ ...currentPlayer, words: newWords });
                    }}
                    className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-sm"
                  />
                ))}
              </div>

              <button
                onClick={addPlayer}
                disabled={players.length >= expectedPlayers}
                className={`w-full py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                  players.length >= expectedPlayers
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                <UserPlus className="w-5 h-5" />
                Agregar Jugador
              </button>
            </div>

            {players.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">Jugadores agregados:</h3>
                <div className="space-y-2">
                  {players.map((player, idx) => (
                    <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-semibold text-gray-800">{player.name}</div>
                      <div className="text-sm text-gray-600">
                        {player.words.length > 0 ? player.words.join(' • ') : 'Sin palabras'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {canStart && (
              <button
                onClick={startGame}
                className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-6 h-6" />
                ¡Iniciar Juego!
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de juego
  if (gameState === 'playing') {
    const currentPlayerData = players[currentRevealIndex];
    const isCurrentPlayerSpy = spyIndices.includes(currentRevealIndex);

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Eye className="w-8 h-8 text-red-600" />
                <h1 className="text-2xl font-bold text-gray-800">Turno {currentRevealIndex + 1}/{players.length}</h1>
              </div>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-sm"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center mb-8">
              {!showingWord ? (
                <>
                  <div className="mb-4">
                    <div className="text-6xl mb-4">👤</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                      {currentPlayerData.name}
                    </h2>
                    <p className="text-gray-600">
                      Es tu turno para ver tu palabra
                    </p>
                  </div>
                  <button
                    onClick={handleRevealClick}
                    className="w-full bg-purple-600 text-white py-6 rounded-xl font-bold text-xl hover:bg-purple-700 transition"
                  >
                    Tocar para Ver
                  </button>
                </>
              ) : (
                <>
                  <div className={`mb-6 p-8 rounded-2xl ${
                    isCurrentPlayerSpy 
                      ? 'bg-gradient-to-br from-red-500 to-red-600' 
                      : 'bg-gradient-to-br from-blue-500 to-blue-600'
                  }`}>
                    <div className="text-white">
                      {isCurrentPlayerSpy ? (
                        <>
                          <div className="text-6xl mb-4">🕵️</div>
                          <div className="text-3xl font-bold">
                            ERES {parseInt(numSpies) > 1 ? 'UN ' : 'EL '}ESPÍA
                          </div>
                          {parseInt(numSpies) > 1 && (
                            <div className="text-lg mt-2 opacity-90">
                              Hay {numSpies} espías en total
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <div className="text-6xl mb-4">📝</div>
                          <div className="text-4xl font-bold">
                            {selectedWord.toUpperCase()}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleRevealClick}
                    className="w-full bg-green-600 text-white py-6 rounded-xl font-bold text-xl hover:bg-green-700 transition"
                  >
                    {currentRevealIndex < players.length - 1 
                      ? '✓ Pasar al Siguiente' 
                      : '✓ Comenzar a Jugar'}
                  </button>
                  <p className="text-gray-500 text-sm mt-4">
                    Pasa el dispositivo al siguiente jugador
                  </p>
                </>
              )}
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <p className="text-xs text-gray-700">
                <strong>Recuerda:</strong> No muestres tu pantalla a los demás jugadores
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de eliminación de jugadores
  if (gameState === 'removePlayers') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <UserMinus className="w-8 h-8 text-red-600" />
              <h1 className="text-3xl font-bold text-gray-800">Eliminar Jugadores</h1>
            </div>

            <div className="mb-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <p className="text-sm text-gray-700">
                Selecciona los jugadores que ya no van a participar. Sus palabras se mantendrán en el pool.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {players.map((player, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <div>
                    <div className="font-semibold text-gray-800">{player.name}</div>
                    <div className="text-sm text-gray-600">
                      {player.words.length > 0 ? player.words.join(' • ') : 'Sin palabras'}
                    </div>
                  </div>
                  <button
                    onClick={() => removePlayer(idx)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Eliminar
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setGameState('freePlay')}
              className="w-full bg-purple-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition"
            >
              Volver al Juego
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de agregar jugadores
  if (gameState === 'addPlayers') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <UserPlus className="w-8 h-8 text-green-600" />
                <h1 className="text-3xl font-bold text-gray-800">Agregar Jugadores</h1>
              </div>
              <div className="text-sm font-semibold text-gray-600 bg-green-100 px-4 py-2 rounded-lg">
                {newPlayersAdded}/{numNewPlayers} agregados
              </div>
            </div>

            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm text-gray-700">
                Agrega el nombre y hasta 3 palabras para cada jugador nuevo.
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Nombre del jugador"
                value={currentPlayer.name}
                onChange={(e) => setCurrentPlayer({ ...currentPlayer, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map(i => (
                  <input
                    key={i}
                    type="text"
                    placeholder={`Palabra ${i + 1} (opcional)`}
                    value={currentPlayer.words[i]}
                    onChange={(e) => {
                      const newWords = [...currentPlayer.words];
                      newWords[i] = e.target.value;
                      setCurrentPlayer({ ...currentPlayer, words: newWords });
                    }}
                    className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-sm"
                  />
                ))}
              </div>

              <button
                onClick={addNewPlayer}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
              >
                <UserPlus className="w-5 h-5" />
                Agregar Jugador
              </button>
            </div>

            <button
              onClick={() => {
                setGameState('freePlay');
                setNumNewPlayers('');
              }}
              className="w-full bg-gray-500 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de juego libre
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Eye className="w-8 h-8 text-red-600" />
              <h1 className="text-3xl font-bold text-gray-800">¡A Jugar!</h1>
            </div>
          </div>

          <div className="mb-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="text-sm text-gray-700">
              <strong>¡Comienza el juego!</strong> Den pistas por turnos. {parseInt(numSpies) > 1 ? 'Los espías deben' : 'El espía debe'} adivinar la palabra 
              sin ser descubiertos. Los demás deben descubrir quiénes son {parseInt(numSpies) > 1 ? 'los espías' : 'el espía'}.
            </p>
          </div>

          <div className="mb-6 p-6 bg-purple-50 rounded-xl">
            <h3 className="font-bold text-gray-800 mb-3 text-center">Reglas del Juego:</h3>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>✅ Todos ven la misma palabra, excepto {parseInt(numSpies) > 1 ? 'los espías' : 'el espía'}</li>
              <li>✅ {parseInt(numSpies) > 1 ? 'Los espías no saben quiénes son los otros espías' : 'El espía no sabe que es espía'}</li>
              <li>✅ Den pistas sutiles por turnos</li>
              <li>✅ {parseInt(numSpies) > 1 ? 'Los espías ganan' : 'El espía gana'} si adivinan la palabra</li>
              <li>✅ Los demás ganan si descubren a {parseInt(numSpies) > 1 ? 'todos los espías' : 'el espía'}</li>
            </ul>
          </div>

          <div className="mb-6">
            <p className="text-gray-600 mb-4 text-center font-semibold">Jugadores en esta partida ({players.length}):</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {players.map((player, idx) => (
                <div key={idx} className="bg-gray-100 px-4 py-2 rounded-lg font-semibold text-gray-700">
                  {player.name}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <button
              onClick={newRound}
              className="bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
            >
              <PlayCircle className="w-6 h-6" />
              Nueva Ronda
            </button>
            <button
              onClick={resetGame}
              className="bg-red-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-6 h-6" />
              Reiniciar Todo
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setGameState('removePlayers')}
              className="bg-orange-600 text-white py-3 rounded-xl font-semibold hover:bg-orange-700 transition flex items-center justify-center gap-2"
            >
              <UserMinus className="w-5 h-5" />
              Eliminar Jugadores
            </button>
            <button
              onClick={() => {
                const num = prompt('¿Cuántos jugadores nuevos?', '1');
                if (num && parseInt(num) >= 1 && parseInt(num) <= 10) {
                  setNumNewPlayers(num);
                  setNewPlayersAdded(0);
                  setGameState('addPlayers');
                } else if (num) {
                  alert('Por favor ingresa entre 1 y 10 jugadores');
                }
              }}
              className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Agregar Jugadores
            </button>
          </div>

          <p className="text-center text-xs text-gray-500 mt-4">
            <strong>Nueva Ronda:</strong> Mismo grupo, nueva palabra y espías<br />
            <strong>Reiniciar Todo:</strong> Volver a empezar desde cero
          </p>
        </div>
      </div>
    </div>
  );
}