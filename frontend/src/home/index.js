import React from 'react';
import '../App.css';
import '../static/css/home/home.css'; 
import logo from '../static/images/LMDR.jpg';
import { useNavigate } from 'react-router-dom';

export default function Home(){

    const navigate = useNavigate();
    const handleCrearPartida = () => {
        navigate('/lobby'); 
    };

    const handleUnirmePartida = () => {
        console.log('Unirme a Partida');
    };

    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Bienvenido a</h1>
                <img src={logo} alt="Logo del juego" />
                <h3>¡A por la Victoria!</h3>

                {!isLoggedIn && (
                    <p>¡Registrate o inicia sesión para jugar!</p>
                )}

                {isLoggedIn && (
                    <div className="buttons-container">
                        <button onClick={crearLobby} className="btn-crear">
                            Crear Partida
                        </button>
                        <button onClick={handleUnirmePartida} className="btn-unirme">
                            Unirme a Partida
                        </button>
                    </div>
                    )
                }
                

                {isAdmin && (
                    <div className='admin-tools'>
                        <p>Admin tools:</p>
                        <Link to="/matches/started">
                            <button className='start-game-button'>Partidas en curso</button>
                        </Link>
                        <Link to="/matches/finished">
                            <button className='start-game-button'>Partidas terminadas</button>
                        </Link>
                    </div>
                    )
                }
            </div>
        </div>
    );
}