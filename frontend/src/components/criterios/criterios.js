import React, { useState } from 'react';
import dice_rolling from './dice_rolling.gif';
import dice1 from './dice1.png';
import dice2 from './dice2.png';
import dice3 from './dice3.png';
import dice4 from './dice4.png';
import dice5 from './dice5.png';
import dice6 from './dice6.png';
import './criterios.css';

export default function Criterios() {
    const [dadoA1, setDadoA1] = useState(null);
    const [dadoA2, setDadoA2] = useState(null);
    const [dadoB1, setDadoB1] = useState(null);
    const [dadoB2, setDadoB2] = useState(null);
    const [isRollingA1, setIsRollingA1] = useState(false);
    const [isRollingA2, setIsRollingA2] = useState(false);
    const [isRollingB1, setIsRollingB1] = useState(false);
    const [isRollingB2, setIsRollingB2] = useState(false);
    const [hasRolledA1, setHasRolledA1] = useState(false);
    const [hasRolledA2, setHasRolledA2] = useState(false);
    const [hasRolledB1, setHasRolledB1] = useState(false);
    const [hasRolledB2, setHasRolledB2] = useState(false);

    const lanzarDadoA1 = () => {
        if (hasRolledA1) return;
        setIsRollingA1(true);
        setTimeout(() => {
            setDadoA1(Math.floor(Math.random() * 6) + 1);
            setIsRollingA1(false);
            setHasRolledA1(true);
        }, 3000);
    };

    const lanzarDadoA2 = () => {
        if (hasRolledA2) return;
        setIsRollingA2(true);
        setTimeout(() => {
            setDadoA2(Math.floor(Math.random() * 6) + 1);
            setIsRollingA2(false);
            setHasRolledA2(true);
        }, 3000);
    };

    const lanzarDadoB1 = () => {
        if (hasRolledB1) return;
        setIsRollingB1(true);
        setTimeout(() => {
            setDadoB1(Math.floor(Math.random() * 6) + 1);
            setIsRollingB1(false);
            setHasRolledB1(true);
        }, 3000);
    };

    const lanzarDadoB2 = () => {
        if (hasRolledB2) return;
        setIsRollingB2(true);
        setTimeout(() => {
            setDadoB2(Math.floor(Math.random() * 6) + 1);
            setIsRollingB2(false);
            setHasRolledB2(true);
        }, 3000);
    };

    return (
        <div className='home-page-container'>
            <h1>¡Comienza la partida!</h1>
            <h3>El anfitrión debe lanzar los dados para elegir los criterios</h3>
            <div className='imagenes'>
                <p>Criterio A</p>
            {isRollingA1 ? (
                <img src={dice_rolling} alt="Rolling" className='elemento'/>
            ) : (
                <>
                    {(dadoA1 === null || dadoA1 === 1) && (
                        <img src={dice1} alt="Dado A1" onClick={lanzarDadoA1} className='elemento' />
                    )}
                    {dadoA1 === 2 && (
                        <img src={dice2} alt="Dado A1" onClick={lanzarDadoA1} className='elemento' />
                    )}
                    {dadoA1 === 3 && (
                        <img src={dice3} alt="Dado A1" onClick={lanzarDadoA1} className='elemento'/>
                    )}
                    {dadoA1 === 4 && (
                        <img src={dice4} alt="Dado A1" onClick={lanzarDadoA1} className='elemento'/>
                    )}
                    {dadoA1 === 5 && (
                        <img src={dice5} alt="Dado A1" onClick={lanzarDadoA1} className='elemento'/>
                    )}
                    {dadoA1 === 6 && (
                        <img src={dice6} alt="Dado A1" onClick={lanzarDadoA1} className='elemento'/>
                    )}
                </>
            )}
            {isRollingA2 ? (
                <img src={dice_rolling} alt="Rolling" className='elemento'/>
            ) : (
                <>
                    {(dadoA2 === null || dadoA2 === 1) && (
                        <img src={dice1} alt="Dado A2" onClick={lanzarDadoA2} className='elemento'/>
                    )}
                    {dadoA2 === 2 && (
                        <img src={dice2} alt="Dado A2" onClick={lanzarDadoA2} className='elemento'/>
                    )}
                    {dadoA2 === 3 && (
                        <img src={dice3} alt="Dado A2" onClick={lanzarDadoA2} className='elemento'/>
                    )}
                    {dadoA2 === 4 && (
                        <img src={dice4} alt="Dado A2" onClick={lanzarDadoA2} className='elemento'/>
                    )}
                    {dadoA2 === 5 && (
                        <img src={dice5} alt="Dado A2" onClick={lanzarDadoA2} className='elemento'/>
                    )}
                    {dadoA2 === 6 && (
                        <img src={dice6} alt="Dado A2" onClick={lanzarDadoA2} className='elemento'/>
                    )}
                </>
            )}
            </div>
            <div className='imagenes'>
            {isRollingB1 ? (
                <img src={dice_rolling} alt="Rolling" className='elemento'/>
            ) : (
                <>
                    {(dadoB1 === null || dadoB1 === 1) && (
                        <img src={dice1} alt="Dado B1" onClick={lanzarDadoB1} className='elemento'/>
                    )}
                    {dadoB1 === 2 && (
                        <img src={dice2} alt="Dado B1" onClick={lanzarDadoB1} className='elemento'/>
                    )}
                    {dadoB1 === 3 && (
                        <img src={dice3} alt="Dado B1" onClick={lanzarDadoB1} className='elemento'/>
                    )}
                    {dadoB1 === 4 && (
                        <img src={dice4} alt="Dado B1" onClick={lanzarDadoB1} className='elemento'/>
                    )}
                    {dadoB1 === 5 && (
                        <img src={dice5} alt="Dado B1" onClick={lanzarDadoB1} className='elemento'/>
                    )}
                    {dadoB1 === 6 && (
                        <img src={dice6} alt="Dado B1" onClick={lanzarDadoB1} className='elemento'/>
                    )}
                </>
            )}
            {isRollingB2 ? (
                <img src={dice_rolling} alt="Rolling" className='elemento'/>
            ) : (
                <>
                    {(dadoB2 === null || dadoB2 === 1) && (
                        <img src={dice1} alt="Dado B2" onClick={lanzarDadoB2} className='elemento'/>
                    )}
                    {dadoB2 === 2 && (
                        <img src={dice2} alt="Dado B2" onClick={lanzarDadoB2} className='elemento'/>
                    )}
                    {dadoB2 === 3 && (
                        <img src={dice3} alt="Dado B2" onClick={lanzarDadoB2} className='elemento'/>
                    )}
                    {dadoB2 === 4 && (
                        <img src={dice4} alt="Dado B2" onClick={lanzarDadoB2} className='elemento'/>
                    )}
                    {dadoB2 === 5 && (
                        <img src={dice5} alt="Dado B2" onClick={lanzarDadoB2} className='elemento'/>
                    )}
                    {dadoB2 === 6 && (
                        <img src={dice6} alt="Dado B2" onClick={lanzarDadoB2} className='elemento'/>
                    )}
                </>
            )}
            </div>
        </div>
    );
}