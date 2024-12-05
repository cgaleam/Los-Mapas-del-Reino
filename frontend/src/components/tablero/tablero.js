import React from 'react';
import '../../App.css';
import { useParams } from 'react-router-dom';

export default function Tablero() {
  
    const { lobbyId } = useParams(); 

    return (
        <div className="tablero-container">
            <h1>Screen del Tablero</h1>

            <p>Código de la lobby: <strong>{lobbyId}</strong></p>
            <div className="game-board">
                <p>Aquí va el tablero de juego</p>
            </div>
            
        </div>
    );
}