import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_GET_ALL = 'http://localhost:8080/games';
const API_POST_GAME = 'http://localhost:8080/addGame';
const API_DELETE_GAME = 'http://localhost:8080/games';

const GamePortal = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('existingGames');
    const [newGame, setNewGame] = useState({
        gameID: '',
        gameName: '',
        gameDescription: '',
        gameCategory: ''
    });

    useEffect(() => {
        document.body.style.background = 'linear-gradient(to right, #ff416c, #ff4b2b)';
        return () => {
            document.body.style.background = '';
        };
    }, []);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const response = await axios.get(API_GET_ALL);
                setGames(response.data);
            } catch (err) {
                setError('Failed to fetch games.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchGames();
    }, []);

    const gamesByCategory = games.reduce((acc, game) => {
        const category = game.gameCategory || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(game);
        return acc;
    }, {});

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewGame(prevGame => ({ ...prevGame, [name]: value }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(API_POST_GAME, newGame);
            setGames(prevGames => [...prevGames, response.data]);
            setNewGame({ gameID: '', gameName: '', gameDescription: '', gameCategory: '' });
            setActiveTab('existingGames');
        } catch (err) {
            setError('Failed to create game.');
            console.error(err);
        }
    };

    const handleDeleteGame = async (id) => {
        try {
            await axios.delete(`${API_DELETE_GAME}/${id}`);
            setGames(prevGames => prevGames.filter(game => game.gameID !== id));
        } catch (err) {
            setError('Failed to delete game.');
            console.error(err);
        }
    };

    if (loading) return <div>Loading games...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div style={{
            fontFamily: 'Arial, sans-serif',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center', // Centers children horizontally
            justifyContent: 'flex-start', // Keeps content at the top
            padding: '20px'
        }}>
            <h1 style={{ color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Game Portal</h1>

            {/* Tab buttons */}
            <div style={{ display: 'flex', marginBottom: '20px', backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: '8px', padding: '5px' }}>
                <button
                    onClick={() => setActiveTab('existingGames')}
                    style={{
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '5px',
                        backgroundColor: activeTab === 'existingGames' ? '#ff6b6b' : 'transparent',
                        color: activeTab === 'existingGames' ? 'white' : '#333',
                        fontWeight: activeTab === 'existingGames' ? 'bold' : 'normal',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                >
                    Existing Games
                </button>
                <button
                    onClick={() => setActiveTab('addGame')}
                    style={{
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '5px',
                        backgroundColor: activeTab === 'addGame' ? '#ff6b6b' : 'transparent',
                        color: activeTab === 'addGame' ? 'white' : '#333',
                        fontWeight: activeTab === 'addGame' ? 'bold' : 'normal',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                >
                    Add New Game
                </button>
            </div>

            {/* Tab content wrapper, now also centered */}
            <div style={{
                width: '100%',
                maxWidth: '1200px', // Provides a max-width for large screens
                display: 'flex',
                justifyContent: 'center', // Horizontally centers the tab content
                flexDirection: 'row', // Stacks content inside vertically
                alignItems: 'center' // Centers items like headings inside the content
            }}>
                {activeTab === 'addGame' && (
                    <div style={{ width: '100%', maxWidth: '600px', backgroundColor: 'rgba(255,255,255,0.9)', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
                        <h2 style={{color: '#333'}}>Add a New Game</h2>
                        <form onSubmit={handleFormSubmit}>
                            <div style={{ marginBottom: '10px' }}>
                                <label style={{color: '#333'}}>Game ID:</label>
                                <input
                                    type="number"
                                    name="gameID"
                                    value={newGame.gameID}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label style={{color: '#333'}}>Game Name:</label>
                                <input
                                    type="text"
                                    name="gameName"
                                    value={newGame.gameName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label style={{color: '#333'}}>Game Description:</label>
                                <input
                                    type="text"
                                    name="gameDescription"
                                    value={newGame.gameDescription}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label style={{color: '#333'}}>Game Category:</label>
                                <input
                                    type="text"
                                    name="gameCategory"
                                    value={newGame.gameCategory}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <button type="submit" style={{ padding: '10px 15px' }}>Add Game</button>
                        </form>
                    </div>
                )}

                {activeTab === 'existingGames' && (
                    <div style={{ width: '100%', maxWidth: '90%', backgroundColor: 'rgba(255,255,255,0.9)', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
                        <h2 style={{color: '#333'}}>Existing Games</h2>
                        {Object.keys(gamesByCategory).length > 0 ? (
                            Object.keys(gamesByCategory).map(category => (
                                <div key={category} style={{ marginBottom: '20px', padding: '10px' }}>
                                    <h3 style={{ borderBottom: '2px solid #ddd', paddingBottom: '10px', color: '#333' }}>{category}</h3>
                                    <ul style={{
                                        listStyle: 'inherit',
                                        padding: 0,
                                        display: 'flex',
                                        width: '100%',
                                        flexWrap: 'wrap',
                                        gap: '15px'
                                    }}>
                                        {gamesByCategory[category].map(game => (
                                            <li key={game.gameID} style={{
                                                border: '1px solid #eee',
                                                borderRadius: '8px',
                                                padding: '15px',
                                                flex: '0 0 auto',
                                                width: '380px',
                                                height: '180px',
                                                backgroundColor: 'white',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }}>
                                                <strong style={{ display: 'block', fontSize: '1.2em', marginBottom: '5px', color: '#333' }}>{game.gameName}</strong>
                                                <p style={{ margin: '5px 0', color: '#666' }}>{game.gameDescription}</p>
                                                <button
                                                    onClick={() => handleDeleteGame(game.gameID)}
                                                    style={{ background: '#ff4b2b', color: 'white', border: 'none', padding: '8px 12px', cursor: 'pointer', borderRadius: '4px' }}
                                                >
                                                    Delete
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))
                        ) : (
                            <p style={{color: '#333'}}>No games found.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GamePortal;
