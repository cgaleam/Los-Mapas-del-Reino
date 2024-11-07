import React, { useState } from 'react';
import '../App.css';
import '../static/css/home/home.css'; 
import logo from '../static/images/LMDR.jpg';
import { useNavigate } from 'react-router-dom';

export default function Home(){
    
    const [lobbyId, setLobbyId] = useState(null);

    const navigate = useNavigate();

    const crearLobby = async () => {
        try {
            // Aquí haces la llamada a tu API o backend para crear el lobby
            // Por ejemplo, algo como fetch o axios, que simula una respuesta con un lobby ID:
            const response = await fetch('/api/v1/lobbies/create', { method: 'POST' });
           
            const data = await response.json();

            // Guardamos el ID del lobby que se devuelve
            setLobbyId(data.lobbyId);

            // Redirigimos a la página del lobby con el ID de la partida
            navigate(`/lobbies/${data.lobbyId}`);
        } catch (error) {
            console.error('Error creando el lobby:', error);
        }
    };

    const handleCrearPartida = () => {
        // Llamamos a la función para crear el lobby
        crearLobby();
    };

    const handleUnirmePartida = () => {
        navigate('/joinLobby')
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