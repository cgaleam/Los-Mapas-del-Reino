import React from 'react';
import '../App.css';
import { useLocation } from 'react-router-dom';

export default function Tablero() {
    const location = useLocation();
    const { lobbyCode } = location.state; //se trae el codigo de la lobby

    return (
        <div className="tablero-container">
            <h1>Screen del Tablero</h1>
            <p>Código de la lobby: <strong>{lobbyCode}</strong></p>
            <div className="game-board">
                <p>Aquí va el tablero de juego</p>
            </div>
        </div>
    );
}