import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'frontend/src/static/css/lobby/joinLobby.css';

export default function JoinLobby(){
    const navigate = useNavigate();
    const [code, setCode] = useState('');
    const [playerId, setPlayerId] = useState('');
    const [lobbyId, setLobbyId] = useState('');
    const [message, setMessage] = useState('');

    const handleJoin = async (event) => {
        event.preventDefault();

        try {
            const response = await axios.post('/api/v1/lobbies/join', null, {
                params: { code: code, playerId: playerId, lobbyId: lobbyId }
            });
            if (response.data.success) {
                setMessage('Te has unido a la lobby.');
                navigate(`/api/v1/lobbies/join/${lobbyId}`);
            } else {
                setMessage(response.data.message || 'No se pudo unir a la lobby.');
            }
        } catch (error) {
            console.error('Error al unirse a la lobby:', error);
            setMessage('Hubo un error al intentar unirse a la lobby.');
        }
    };

    return (
        <div className="join-page-container">
            <div className="join-lobby-container">
            <h2>Unirse a una Lobby</h2>
            <form onSubmit={handleJoin}>
                <label>
                    Código de la Lobby:
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        required
                    />
                </label>
                <button type="submit">Unirse</button>
            </form>
            {message && <p>{message}</p>}
            </div>
        </div >
    );
}



