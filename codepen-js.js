// CodePen用統合JavaScript
// 外部ライブラリとして以下を追加してください：
// React: https://unpkg.com/react@18/umd/react.development.js
// ReactDOM: https://unpkg.com/react-dom@18/umd/react-dom.development.js
// Babel: https://unpkg.com/@babel/standalone/babel.min.js

const { useState, useEffect } = React;

// Menu information
const menuInfo = {
  'lead-left': 'リード左',
  'lead-right': 'リード右',
  'givego-left': 'ギブゴ左',
  'givego-right': 'ギブゴ右',
  'grabo-left': 'グラボ左',
  'grabo-right': 'グラボ右'
};

const STORAGE_KEY = 'squareAppData_v2';

// DateScreen Component
const DateScreen = ({ onSetDate, showNotification }) => {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date().toISOString().split('T')[0];
    return today;
  });

  const handleSetDate = () => {
    if (selectedDate) {
      onSetDate(selectedDate);
    } else {
      showNotification('日付を選択してください', 'error');
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-2xl">
      <div className="text-center">
        <h2 className="text-2xl mb-8">練習日を選択してください</h2>
        <div className="bg-gradient-to-br from-gray-50 to-gray-200 rounded-xl p-8 border-2 border-gray-200">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-xl p-3 border-2 border-gray-200 rounded-lg mx-2 bg-white transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
          />
          <button
            onClick={handleSetDate}
            className="ml-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            練習開始
          </button>
        </div>
      </div>
    </div>
  );
};

// MenuScreen Component
const MenuScreen = ({ menuInfo, onSelectMenu, onShowDateScreen }) => {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-2xl">
      <h2 className="text-center text-2xl mb-5">練習メニューを選択</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
        {Object.entries(menuInfo).map(([menuId, menuTitle]) => (
          <button
            key={menuId}
            onClick={() => onSelectMenu(menuId)}
            className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-2xl cursor-pointer transition-all duration-300 border-none text-center hover:transform hover:-translate-y-1 hover:scale-105 hover:shadow-xl focus:outline-none group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
            <div className="relative z-10">
              <div className="text-xl font-bold mb-2">{menuTitle}</div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="text-center">
        <button
          onClick={onShowDateScreen}
          className="px-5 py-3 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:transform hover:-translate-y-0.5 focus:outline-none"
        >
          日付を変更
        </button>
      </div>
    </div>
  );
};

// PracticeScreen Component
const PracticeScreen = ({ 
  currentDate, 
  currentMenu, 
  menuInfo, 
  selectedPlayers, 
  playerHistory, 
  formatDate,
  onShowDateScreen,
  onShowMenuScreen,
  onShowStatsScreen,
  onAddPlayer,
  onRemovePlayer,
  onOpenModal 
}) => {
  const [playerInput, setPlayerInput] = useState('');

  const handleAddPlayer = () => {
    if (onAddPlayer(playerInput)) {
      setPlayerInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddPlayer();
    }
  };

  const handlePlayerClick = (playerId) => {
    let clickTimer;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
      onOpenModal(playerId);
    }, 250);
  };

  const handlePlayerDoubleClick = (playerId) => {
    onRemovePlayer(playerId);
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-2xl">
      {/* Top Navigation */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl mb-5 flex justify-between items-center flex-wrap gap-2 shadow-lg">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="bg-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-sm">
            日付: {formatDate(currentDate)}
          </div>
          <div className="bg-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-sm">
            メニュー: {menuInfo[currentMenu]}
          </div>
          <div className="bg-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-sm">
            選手: {selectedPlayers.length}名
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={onShowDateScreen}
            className="px-4 py-2 bg-gray-300/90 text-gray-700 rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:transform hover:-translate-y-0.5 focus:outline-none"
          >
            日付変更
          </button>
          <button
            onClick={onShowMenuScreen}
            className="px-4 py-2 bg-gray-300/90 text-gray-700 rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:transform hover:-translate-y-0.5 focus:outline-none"
          >
            メニュー変更
          </button>
          <button
            onClick={onShowStatsScreen}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none"
          >
            記録を表示
          </button>
        </div>
      </div>

      {/* Player Selection */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 rounded-2xl p-6 mb-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center mb-5">
          <div className="md:col-span-2">
            <input
              type="text"
              value={playerInput}
              onChange={(e) => setPlayerInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="選手名を入力または選択..."
              list="player-suggestions"
              className="w-full p-3 border-2 border-gray-200 rounded-lg bg-white transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
            />
            <datalist id="player-suggestions">
              {[...new Set(playerHistory)].map(name => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>
          <button
            onClick={handleAddPlayer}
            className="px-5 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none"
          >
            追加
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {selectedPlayers.map(player => (
            <div
              key={player.id}
              onClick={() => handlePlayerClick(player.id)}
              onDoubleClick={() => handlePlayerDoubleClick(player.id)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 cursor-pointer transition-all duration-300 hover:transform hover:scale-105 animate-fadeIn"
              style={{ animation: 'fadeIn 0.3s ease' }}
            >
              <span>{player.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// StatsScreen Component
const StatsScreen = ({ currentDate, currentMenu, selectedPlayers, data, onShowPracticeScreen }) => {
  const getTotalStats = (playerId) => {
    const playerData = data[currentDate]?.[currentMenu]?.[playerId];
    if (!playerData) return null;

    const totalStats = {
      pass: { success: 0, fail: 0 },
      catch: { success: 0, badpass: 0, deflection: 0, miss: 0 }
    };

    ['center', 'fourPoints'].forEach(category => {
      const catData = playerData[category];
      totalStats.pass.success += catData.pass.success;
      totalStats.pass.fail += catData.pass.fail;
      totalStats.catch.success += catData.catch.success;
      totalStats.catch.badpass += catData.catch.badpass;
      totalStats.catch.deflection += catData.catch.deflection;
      totalStats.catch.miss += catData.catch.miss;
    });

    return totalStats;
  };

  const getSuccessRate = (success, total) => {
    return total === 0 ? 0 : ((success / total) * 100).toFixed(1);
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-2xl">
      <div className="text-center mb-5">
        <h2 className="text-2xl mb-3">練習統計</h2>
        <button
          onClick={onShowPracticeScreen}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          練習に戻る
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {selectedPlayers.map((player) => {
          const stats = getTotalStats(player.id);
          if (!stats) return null;

          const passTotal = stats.pass.success + stats.pass.fail;
          const catchTotal = stats.catch.success + stats.catch.badpass + stats.catch.deflection + stats.catch.miss;

          return (
            <div key={player.id} className="bg-gradient-to-br from-white to-gray-100 rounded-xl p-5 border-2 border-gray-200 shadow-lg">
              <h3 className="text-xl font-bold text-center mb-4 text-gray-800">{player.name}</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">パス</h4>
                  <div className="text-sm space-y-1">
                    <div>成功: <span className="font-semibold text-green-600">{stats.pass.success}</span></div>
                    <div>失敗: <span className="font-semibold text-red-600">{stats.pass.fail}</span></div>
                    <div>合計: {passTotal}</div>
                    <div>成功率: <span className="font-semibold">{getSuccessRate(stats.pass.success, passTotal)}%</span></div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">キャッチ</h4>
                  <div className="text-sm space-y-1">
                    <div>成功: <span className="font-semibold text-green-600">{stats.catch.success}</span></div>
                    <div>バッドパス: <span className="font-semibold text-yellow-600">{stats.catch.badpass}</span></div>
                    <div>デフレクション: <span className="font-semibold text-orange-600">{stats.catch.deflection}</span></div>
                    <div>ミス: <span className="font-semibold text-red-600">{stats.catch.miss}</span></div>
                    <div>合計: {catchTotal}</div>
                    <div>成功率: <span className="font-semibold">{getSuccessRate(stats.catch.success, catchTotal)}%</span></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// PlayerModal Component
const PlayerModal = ({ player, playerData, onClose, onRecordResult, onUndoLastAction }) => {
  if (!playerData) return null;

  const categories = [
    { id: 'center', title: 'センター' },
    { id: 'fourPoints', title: '4ポイント' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{player.name}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map(category => (
            <div key={category.id} className="space-y-4">
              <h3 className="text-lg font-semibold text-center bg-gray-100 py-2 rounded-lg">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-3 text-center">パス</h4>
                  <div className="text-sm text-center mb-3">
                    <div>成功: {playerData[category.id].pass.success}</div>
                    <div>失敗: {playerData[category.id].pass.fail}</div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => onRecordResult(player.id, category.id, 'pass', 'success')}
                      className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-bold cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-0.5 text-xs uppercase tracking-wide"
                    >
                      成功
                    </button>
                    <button
                      onClick={() => onRecordResult(player.id, category.id, 'pass', 'fail')}
                      className="w-full px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-bold cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-0.5 text-xs uppercase tracking-wide"
                    >
                      失敗
                    </button>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-800 mb-3 text-center">キャッチ</h4>
                  <div className="text-xs text-center mb-3">
                    <div>成功: {playerData[category.id].catch.success}</div>
                    <div>バッドパス: {playerData[category.id].catch.badpass}</div>
                    <div>デフレクション: {playerData[category.id].catch.deflection}</div>
                    <div>ミス: {playerData[category.id].catch.miss}</div>
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() => onRecordResult(player.id, category.id, 'catch', 'success')}
                      className="w-full px-2 py-1 bg-gradient-to-r from-green-500 to-green-600 text-white rounded font-bold text-xs"
                    >
                      成功
                    </button>
                    <button
                      onClick={() => onRecordResult(player.id, category.id, 'catch', 'badpass')}
                      className="w-full px-2 py-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded font-bold text-xs"
                    >
                      バッドパス
                    </button>
                    <button
                      onClick={() => onRecordResult(player.id, category.id, 'catch', 'deflection')}
                      className="w-full px-2 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded font-bold text-xs"
                    >
                      デフレクション
                    </button>
                    <button
                      onClick={() => onRecordResult(player.id, category.id, 'catch', 'miss')}
                      className="w-full px-2 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white rounded font-bold text-xs"
                    >
                      ミス
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => onUndoLastAction(player.id)}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            最後の操作を取り消し
          </button>
        </div>

        {playerData.history && playerData.history.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold mb-2">最近の記録:</h4>
            <div className="text-sm space-y-1 max-h-32 overflow-y-auto">
              {playerData.history.slice(0, 5).map((item, index) => (
                <div key={index} className="flex gap-2">
                  <span className="font-medium">{item.category === 'center' ? 'センター' : '4ポイント'}</span>
                  <span>{item.skill === 'pass' ? 'パス' : 'キャッチ'}</span>
                  <span className="text-gray-600">{item.result}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Notification Component
const Notification = ({ message, type }) => {
  return (
    <div className={`fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white z-50 animate-slideInRight ${
      type === 'error' ? 'bg-red-500' : 'bg-green-500'
    }`}>
      {message}
    </div>
  );
};

// SaveIndicator Component
const SaveIndicator = ({ saveState }) => {
  const formatTime = (date) => {
    return date.toLocaleTimeString('ja-JP', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (saveState.saving) {
    return (
      <div className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-40">
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
        <span className="text-sm">保存中...</span>
      </div>
    );
  }

  if (saveState.error) {
    return (
      <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-40">
        <span className="text-sm">⚠️ {saveState.error}</span>
      </div>
    );
  }

  if (saveState.lastSaved) {
    return (
      <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-40 opacity-75">
        <span className="text-sm">✓ 保存済み {formatTime(saveState.lastSaved)}</span>
      </div>
    );
  }

  return null;
};

// Main App Component
const App = () => {
  const [currentScreen, setCurrentScreen] = useState('date');
  const [appState, setAppState] = useState({
    currentDate: null,
    currentMenu: null,
    playerHistory: [],
    selectedPlayers: [],
    data: {},
    nextPlayerId: 1,
    activePlayerId: null,
  });
  const [notification, setNotification] = useState({
    message: '',
    type: 'success',
    show: false
  });
  const [saveState, setSaveState] = useState({
    saving: false,
    lastSaved: null,
    error: null
  });

  // Load data from localStorage on component mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        setAppState(prev => ({
          ...prev,
          currentDate: parsedData.currentDate || null,
          currentMenu: parsedData.currentMenu || null,
          playerHistory: parsedData.playerHistory || [],
          selectedPlayers: parsedData.selectedPlayers || [],
          data: parsedData.data || {},
          nextPlayerId: parsedData.nextPlayerId || 1,
        }));
        
        // Set appropriate screen based on restored state
        if (parsedData.currentDate && parsedData.currentMenu && parsedData.selectedPlayers?.length > 0) {
          setCurrentScreen('practice');
        } else if (parsedData.currentDate) {
          setCurrentScreen('menu');
        } else {
          setCurrentScreen('date');
        }
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  }, []);

  // Auto-save data to localStorage with visual feedback
  useEffect(() => {
    // Skip saving on initial load when data is empty
    if (appState.playerHistory.length === 0 && 
        Object.keys(appState.data).length === 0 && 
        appState.nextPlayerId === 1 && 
        !appState.currentDate && 
        !appState.currentMenu &&
        appState.selectedPlayers.length === 0) {
      return;
    }

    const saveData = async () => {
      setSaveState(prev => ({ ...prev, saving: true, error: null }));
      
      try {
        const dataToSave = {
          currentDate: appState.currentDate,
          currentMenu: appState.currentMenu,
          playerHistory: appState.playerHistory,
          selectedPlayers: appState.selectedPlayers,
          data: appState.data,
          nextPlayerId: appState.nextPlayerId
        };
        
        // Add a small delay to show the saving state
        await new Promise(resolve => setTimeout(resolve, 200));
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
        
        setSaveState({
          saving: false,
          lastSaved: new Date(),
          error: null
        });

        // Hide the success indicator after 3 seconds
        setTimeout(() => {
          setSaveState(prev => ({ ...prev, lastSaved: null }));
        }, 3000);
        
      } catch (error) {
        console.error('Failed to save data:', error);
        setSaveState({
          saving: false,
          lastSaved: null,
          error: 'データの保存に失敗しました'
        });
        
        // Hide error after 5 seconds
        setTimeout(() => {
          setSaveState(prev => ({ ...prev, error: null }));
        }, 5000);
      }
    };

    saveData();
  }, [appState.currentDate, appState.currentMenu, appState.playerHistory, appState.selectedPlayers, appState.data, appState.nextPlayerId]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type, show: true });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}`;
  };

  const initializeDateData = (date) => {
    if (!appState.data[date]) {
      setAppState(prev => ({
        ...prev,
        data: {
          ...prev.data,
          [date]: Object.keys(menuInfo).reduce((acc, menu) => {
            acc[menu] = {};
            return acc;
          }, {})
        }
      }));
    }
  };

  const initializePlayerData = (playerId, date, menu) => {
    const initialData = {
      pass: { success: 0, fail: 0 },
      catch: { success: 0, badpass: 0, deflection: 0, miss: 0 }
    };

    setAppState(prev => {
      if (!prev.data[date]?.[menu]?.[playerId]) {
        return {
          ...prev,
          data: {
            ...prev.data,
            [date]: {
              ...prev.data[date],
              [menu]: {
                ...prev.data[date]?.[menu],
                [playerId]: {
                  center: JSON.parse(JSON.stringify(initialData)),
                  fourPoints: JSON.parse(JSON.stringify(initialData)),
                  history: []
                }
              }
            }
          }
        };
      }
      return prev;
    });
  };

  const setDate = (date) => {
    setAppState(prev => ({ ...prev, currentDate: date }));
    initializeDateData(date);
    setCurrentScreen('menu');
  };

  const selectMenu = (menuId) => {
    setAppState(prev => ({ ...prev, currentMenu: menuId }));
    // Initialize player data for existing players
    if (appState.currentDate) {
      appState.selectedPlayers.forEach(player => {
        initializePlayerData(player.id, appState.currentDate, menuId);
      });
    }
    setCurrentScreen('practice');
  };

  const addPlayer = (playerName) => {
    if (!playerName.trim()) {
      showNotification('選手名を入力または選択してください', 'error');
      return false;
    }

    if (appState.selectedPlayers.some(p => p.name === playerName)) {
      showNotification('この選手は既に追加されています', 'error');
      return false;
    }

    const newPlayer = { id: appState.nextPlayerId, name: playerName };
    
    setAppState(prev => ({
      ...prev,
      selectedPlayers: [...prev.selectedPlayers, newPlayer],
      playerHistory: prev.playerHistory.includes(playerName) 
        ? prev.playerHistory 
        : [playerName, ...prev.playerHistory],
      nextPlayerId: prev.nextPlayerId + 1
    }));

    if (appState.currentDate && appState.currentMenu) {
      initializePlayerData(newPlayer.id, appState.currentDate, appState.currentMenu);
    }

    showNotification(`${playerName} を追加しました`);
    return true;
  };

  const removePlayer = (playerIdToRemove) => {
    if (confirm('この選手を削除しますか？')) {
      setAppState(prev => ({
        ...prev,
        selectedPlayers: prev.selectedPlayers.filter(p => p.id !== playerIdToRemove)
      }));
    }
  };

  const openModal = (playerId) => {
    setAppState(prev => ({ ...prev, activePlayerId: playerId }));
  };

  const closeModal = () => {
    setAppState(prev => ({ ...prev, activePlayerId: null }));
  };

  const recordResult = (playerId, category, skill, result) => {
    if (!appState.currentDate || !appState.currentMenu) return;

    setAppState(prev => {
      const playerData = prev.data[appState.currentDate]?.[appState.currentMenu]?.[playerId];
      if (playerData) {
        const updatedPlayerData = { ...playerData };
        updatedPlayerData[category][skill][result]++;
        updatedPlayerData.history.unshift({ category, skill, result });
        if (updatedPlayerData.history.length > 10) {
          updatedPlayerData.history.pop();
        }

        return {
          ...prev,
          data: {
            ...prev.data,
            [appState.currentDate]: {
              ...prev.data[appState.currentDate],
              [appState.currentMenu]: {
                ...prev.data[appState.currentDate][appState.currentMenu],
                [playerId]: updatedPlayerData
              }
            }
          }
        };
      }
      return prev;
    });
  };

  const undoLastAction = (playerId) => {
    if (!appState.currentDate || !appState.currentMenu) return;

    setAppState(prev => {
      const playerData = prev.data[appState.currentDate]?.[appState.currentMenu]?.[playerId];
      if (playerData && playerData.history.length > 0) {
        const updatedPlayerData = { ...playerData };
        const lastAction = updatedPlayerData.history.shift();
        if (updatedPlayerData[lastAction.category][lastAction.skill][lastAction.result] > 0) {
          updatedPlayerData[lastAction.category][lastAction.skill][lastAction.result]--;
        }

        showNotification('最後の操作を取り消しました');

        return {
          ...prev,
          data: {
            ...prev.data,
            [appState.currentDate]: {
              ...prev.data[appState.currentDate],
              [appState.currentMenu]: {
                ...prev.data[appState.currentDate][appState.currentMenu],
                [playerId]: updatedPlayerData
              }
            }
          }
        };
      } else {
        showNotification('取り消す操作がありません', 'error');
        return prev;
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 to-blue-600">
      <div className="max-w-7xl mx-auto p-4">
        <header className="text-center text-white mb-5">
          <h1 className="text-4xl mb-2">スクエア</h1>
        </header>

        {currentScreen === 'date' && (
          <DateScreen 
            onSetDate={setDate}
            showNotification={showNotification}
          />
        )}

        {currentScreen === 'menu' && (
          <MenuScreen
            menuInfo={menuInfo}
            onSelectMenu={selectMenu}
            onShowDateScreen={() => setCurrentScreen('date')}
          />
        )}

        {currentScreen === 'practice' && appState.currentDate && appState.currentMenu && (
          <PracticeScreen
            currentDate={appState.currentDate}
            currentMenu={appState.currentMenu}
            menuInfo={menuInfo}
            selectedPlayers={appState.selectedPlayers}
            playerHistory={appState.playerHistory}
            formatDate={formatDate}
            onShowDateScreen={() => setCurrentScreen('date')}
            onShowMenuScreen={() => setCurrentScreen('menu')}
            onShowStatsScreen={() => setCurrentScreen('stats')}
            onAddPlayer={addPlayer}
            onRemovePlayer={removePlayer}
            onOpenModal={openModal}
          />
        )}

        {currentScreen === 'stats' && appState.currentDate && appState.currentMenu && (
          <StatsScreen
            currentDate={appState.currentDate}
            currentMenu={appState.currentMenu}
            selectedPlayers={appState.selectedPlayers}
            data={appState.data}
            onShowPracticeScreen={() => setCurrentScreen('practice')}
          />
        )}

        {appState.activePlayerId && appState.currentDate && appState.currentMenu && (
          <PlayerModal
            player={appState.selectedPlayers.find(p => p.id === appState.activePlayerId)}
            playerData={appState.data[appState.currentDate]?.[appState.currentMenu]?.[appState.activePlayerId]}
            onClose={closeModal}
            onRecordResult={recordResult}
            onUndoLastAction={undoLastAction}
          />
        )}

        {notification.show && (
          <Notification
            message={notification.message}
            type={notification.type}
          />
        )}

        <SaveIndicator saveState={saveState} />
      </div>
    </div>
  );
};

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));