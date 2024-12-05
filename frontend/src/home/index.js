import React, { useState, useEffect } from 'react';
import '../App.css';
import '../static/css/home/home.css';
import logo from '../static/images/LMDR.jpg';
import { useNavigate, Link} from 'react-router-dom';
import tokenService from '../services/token.service';

export default function Home() {
    const user = tokenService.getUser();
    const navigate = useNavigate();
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const generateLobbyId = () => {
        return Math.random().toString(36).substr(2, 6).toUpperCase();
    };

    // Crear lobby simulando un backend con localStorage
    const crearLobby = () => {
        if (!user.username) {
            alert('Por favor, ingresa tu nombre de usuario.');
            return;
        }

        const newLobbyId = generateLobbyId();
        const lobbies = JSON.parse(localStorage.getItem('lobbies')) || {};

        lobbies[newLobbyId] = { players: [user.username] };
        localStorage.setItem('lobbies', JSON.stringify(lobbies));

        navigate(`/lobbies/${newLobbyId}`);
    };


    useEffect(() => {
        const jwt = JSON.parse(window.localStorage.getItem("jwt"));
        if (jwt) {
            setIsLoggedIn(true);
        }
    }, []);

    const handleUnirmePartida = () => {
        if (!user.username) {
            alert('Por favor, ingresa tu nombre de usuario.');
            return;
        }
        navigate('/joinLobby');
    };

    useEffect(() => {
        if(isLoggedIn && user.roles[0] === "ADMIN"){
            setIsAdmin(true);
        }
    }, [user]);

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
