import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../static/css/lobby/lobby.css';
import tokenService from '../services/token.service';

export default function LobbyPage() {
    const { lobbyId } = useParams();
    const [players, setPlayers] = useState([]);
    const navigate = useNavigate();
    const user = tokenService.getUser();

    // Cargar la lista de jugadores del lobby desde localStorage
    useEffect(() => {
        const lobbies = JSON.parse(localStorage.getItem('lobbies')) || {};
        const lobby = lobbies[lobbyId];

        if (lobby) {
            setPlayers(lobby.players);
        } else {
            alert('Lobby no encontrado.');
            navigate('/');
        }
    }, [lobbyId, navigate]);

    // Función para que el jugador salga del lobby
    const leaveLobby = () => {
        const savedLobbies = JSON.parse(localStorage.getItem('lobbies')) || {};
        const lobby = savedLobbies[lobbyId];

        if (lobby) {
            // Eliminar al jugador de la lista
            const updatedPlayers = lobby.players.filter(player => player !== user.username);
            lobby.players = updatedPlayers;

            // Guardar los cambios en localStorage
            savedLobbies[lobbyId] = lobby;
            localStorage.setItem('lobbies', JSON.stringify(savedLobbies));

            // Actualizar el estado de players
            setPlayers(updatedPlayers);

            // Redirigir al usuario al home
            navigate('/');
        }
    };

    // Función para iniciar la partida
    const handleStartGame = () => {
        if (players.length < 1) { //cambiar a 2
            alert('Necesitas al menos 2 jugadores para empezar la partida.');
        } else {
            alert('La partida va a comenzar.');
            navigate(`/tablero/${lobbyId}`);
        }
    };

    return (
        <div className="lobby-page-container">
            <div className="lobby-div">
                <h1>Lobby Code: {lobbyId}</h1>
                <h3>Jugadores:</h3>
                <ul>
                    {players.length > 0 ? (
                        players.map((player, index) => (
                            <li key={index}>{player}</li>
                        ))
                    ) : (
                        <p>No hay jugadores en el lobby.</p>
                    )}
                </ul>
                <div className="buttons-container">
                    <button className="btn-iniciar" onClick={handleStartGame}>
                        Iniciar Partida
                    </button>
                    <button className="btn-salir" onClick={leaveLobby}>
                        Salir del lobby
                    </button>
                </div>
            </div>
        </div>
    );
}
