import React, { useState } from 'react';
import dice_rolling from '../../static/images/components/tablero/dice_rolling.gif';
import dice1 from '../../static/images/components/tablero/dice1.png';
import dice2 from '../../static/images/components/tablero/dice2.png';
import dice3 from '../../static/images/components/tablero/dice3.png';
import dice4 from '../../static/images/components/tablero/dice4.png';
import dice5 from '../../static/images/components/tablero/dice5.png';
import dice6 from '../../static/images/components/tablero/dice6.png';

export default function Tablero() {
    const [dado1, setDado1] = useState(null);
    const [dado2, setDado2] = useState(null);
    const [isRolling1, setIsRolling1] = useState(false);
    const [isRolling2, setIsRolling2] = useState(false);
    const [hasRolled1, setHasRolled1] = useState(false);
    const [hasRolled2, setHasRolled2] = useState(false);

    const lanzarDado1 = () => {
        if (hasRolled1) return;
        setIsRolling1(true);
        setTimeout(() => {
            setDado1(Math.floor(Math.random() * 6) + 1);
            setIsRolling1(false);
            setHasRolled1(true);
        }, 1000);
    };

    const lanzarDado2 = () => {
        if (hasRolled2) return;
        setIsRolling2(true);
        setTimeout(() => {
            setDado2(Math.floor(Math.random() * 6) + 1);
            setIsRolling2(false);
            setHasRolled2(true);
        }, 1000);
    };

    return (
        <div className='dices'>
            {isRolling1 ? (
                <img src={dice_rolling} alt="Rolling" />
            ) : (
                <>
                    {(dado1 === null || dado1 === 1) && (
                        <img src={dice1} alt="Dado 1" onClick={lanzarDado1} />
                    )}
                    {dado1 === 2 && (
                        <img src={dice2} alt="Dado 1" onClick={lanzarDado1} />
                    )}
                    {dado1 === 3 && (
                        <img src={dice3} alt="Dado 1" onClick={lanzarDado1} />
                    )}
                    {dado1 === 4 && (
                        <img src={dice4} alt="Dado 1" onClick={lanzarDado1} />
                    )}
                    {dado1 === 5 && (
                        <img src={dice5} alt="Dado 1" onClick={lanzarDado1} />
                    )}
                    {dado1 === 6 && (
                        <img src={dice6} alt="Dado 1" onClick={lanzarDado1} />
                    )}
                </>
            )}
            {isRolling2 ? (
                <img src={dice_rolling} alt="Rolling" />
            ) : (
                <>
                    {(dado2 === null || dado2 === 1) && (
                        <img src={dice1} alt="Dado 2" onClick={lanzarDado2} />
                    )}
                    {dado2 === 2 && (
                        <img src={dice2} alt="Dado 2" onClick={lanzarDado2} />
                    )}
                    {dado2 === 3 && (
                        <img src={dice3} alt="Dado 2" onClick={lanzarDado2} />
                    )}
                    {dado2 === 4 && (
                        <img src={dice4} alt="Dado 2" onClick={lanzarDado2} />
                    )}
                    {dado2 === 5 && (
                        <img src={dice5} alt="Dado 2" onClick={lanzarDado2} />
                    )}
                    {dado2 === 6 && (
                        <img src={dice6} alt="Dado 2" onClick={lanzarDado2} />
                    )}
                </>
            )}
        </div>
    );
}