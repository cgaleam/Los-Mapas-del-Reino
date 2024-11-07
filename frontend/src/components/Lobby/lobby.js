import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'frontend/src/static/css/lobby/lobby.css'; 

export default function Lobby() {
    const [jugadores, setJugadores] = useState([]);
    const [lobbyCode, setLobbyCode] = useState('');
    const [dots, setDots] = useState(''); // Estado para los puntos suspensivos
    const navigate = useNavigate();

    useEffect(() => {   
       //falta añadir logica de la peticion al backend
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        setLobbyCode(code);
    }, []);
 
    useEffect(() => {   //movimiento de los puntos suspensivos
        const interval = setInterval(() => {
            setDots(prevDots => (prevDots.length < 3 ? prevDots + '.' : ''));
        }, 500); // Actualiza los puntos suspensivos cada 500ms

        return () => clearInterval(interval); // Limpia el intervalo cuando el componente se desmonta
    }, []);


    const handleIniciarPartida = () => {
        navigate('/tablero', { state: { lobbyCode } }); 
    };

    return (
        <div className="lobby-container">
            <h1>Lobby de Espera</h1>
            <h3>Esperando a que los jugadores se unan{dots}</h3>
            <p>Código de la lobby: <strong>{lobbyCode}</strong></p>

            <ul>
                {jugadores.map((jugador, index) => (
                    <li key={index}>{jugador}</li>
                ))}
            </ul>

            <button 
                onClick={handleIniciarPartida}
                className="btn-iniciar"
                disabled={jugadores.length < 0} //Cambiar a 2
            >
                Iniciar Partida
            </button>
        </div>
    );
}

