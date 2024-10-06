import React, { useState, useEffect } from 'react';
import '../App.css';

export default function Tablero() {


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
            {generatedCode && (
                    <h2 className="generated-code">Código generado: {generatedCode}</h2>
                )}
        </div>
    );
}