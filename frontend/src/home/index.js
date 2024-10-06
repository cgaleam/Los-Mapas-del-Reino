import React from 'react';
import '../App.css';
import '../static/css/home/home.css'; 
import logo from '../static/images/LMDR.jpg';
import { useNavigate } from 'react-router-dom';

export default function Home(){

    const navigate = useNavigate();
    const handleCrearPartida = () => {
        navigate('/tablero'); 
    };

    const handleUnirmePartida = () => {
        console.log('Unirme a Partida');
    };

    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Bienvenido a</h1>
                <img src={logo}/>
                <h3>¡A por la Victoria!</h3>                
                <div className="buttons-container">
                    <button onClick={handleCrearPartida} className="btn-crear">
                        Crear Partida
                    </button>
                    <button onClick={handleUnirmePartida} className="btn-unirme">
                        Unirme a Partida
                    </button>
                </div>
            </div>
        </div>
    );
}