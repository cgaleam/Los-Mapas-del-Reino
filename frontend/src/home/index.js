import React, { useState, useEffect } from 'react';
import '../App.css';
import '../static/css/home/home.css'; 
import logo from '../static/images/LMDR.jpg';
import { useNavigate, Link} from 'react-router-dom';
import tokenService from '../services/token.service';

export default function Home(){
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const handleCrearPartida = () => {
        navigate('/lobby'); 
    };
    const jwt = JSON.parse(window.localStorage.getItem("jwt"));
    const user = tokenService.getUser();


    useEffect(() => {
        const jwt = JSON.parse(window.localStorage.getItem("jwt"));
        if (jwt) {
            setIsLoggedIn(true);
        }
    }, []);

    const handleUnirmePartida = () => {
        console.log('Unirme a Partida');
    };

    useEffect(() => {
        if(isLoggedIn && user.roles[0] == "ADMIN"){
            setIsAdmin(true);
        }
    }, [user]);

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

                {isAdmin && (
                    <div>
                        <Link to="/matches/started">
                            <button className='start-game-button'>Partidas en curso</button>
                        </Link>
                        <Link to="/matches/finished">
                            <button className='start-game-button'>Partidas terminadas</button>
                        </Link>
                    </div>
                    )
                }

                {isLoggedIn && (
                    <div>
                        <Link to="/playerMatches">
                            <button className='start-game-button'>Mis Partidas</button>
                        </Link>
                    </div>
                    )
                }
            </div>
        </div>
    );
}