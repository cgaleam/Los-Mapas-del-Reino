import React, { useState, useEffect } from 'react';
import '../App.css';
import { useLocation } from 'react-router-dom';

export default function Tablero() {
    const location = useLocation();
  
    const { lobbyCode } = location.state; //se trae el codigo de la lobby



    const [generatedCode, setGeneratedCode] = useState(null);

    const generateCode = () => {
        const newCode = Math.floor(100000 + Math.random() * 900000);
        setGeneratedCode(newCode);
    };

    useEffect(() => {
        generateCode();
    }, []);

    return (
        <div className="tablero-container">
            <h1>Screen del Tablero</h1>

            <p>Código de la lobby: <strong>{lobbyCode}</strong></p>
            <div className="game-board">
                <p>Aquí va el tablero de juego</p>
            </div>
            {generatedCode && (
                    <h2 className="generated-code">Código generado: {generatedCode}</h2>
                )}
        </div>
    );
}
