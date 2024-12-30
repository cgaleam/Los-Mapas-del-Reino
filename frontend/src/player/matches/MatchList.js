import React, { useState, useEffect } from 'react';
import '../../App.css';
import '../../static/css/matchList/matchList.css';
import tokenService from '../../services/token.service';
import { Link } from 'react-router-dom'; 
import { useNavigate } from 'react-router-dom';

export default function MatchList() {

    const [matches, setMatches] = useState([]);
    const navigation = useNavigate();

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const jwt = tokenService.getLocalAccessToken();
                const matchesResponse = await fetch(`/api/v1/matches/created`, {
                    headers: {
                        Authorization: `Bearer ${jwt}`,
                        "Content-Type": "application/json"
                    },
                });
                const matchesData = await matchesResponse.json();
                if (matchesData) {
                    const validMatches = matchesData.filter(match => match.players && match.players.length > 0);
                    setMatches(validMatches);
                }
            } catch (error) {
                console.error("Error fetching matches:", error);
            }
        };

        fetchMatches();

        const interval = setInterval(fetchMatches, 5000); 

        return () => clearInterval(interval); 
    }, []); 

    async function joinMatch(matchId) {
        try {
            const jwt = tokenService.getLocalAccessToken();
            const joinMatchResponse = await fetch(`/api/v1/matches/join/${matchId}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const joinMatchData = await joinMatchResponse.json();
            if (joinMatchData) {
                navigation(`/lobbies/${matchId}`);
            }
        } catch (error) {
            console.error("Error joining match:", error);
        }
    }

    return (
        <div className="matchList-page-container">
            <h1>Partidas disponibles</h1>
            {matches.length === 0 && <h2>No hay partidas disponibles</h2>}
            {matches.length > 0 && (
                <div className="hero-div">
                    <div className='scrollable-div'>
                        <table style={{
                            maxWidth: '100%',
                            margin: 'auto',
                            tableLayout: 'fixed',
                        }}>
                            <thead>
                                <tr>
                                    <th style={{ paddingRight: '30px', paddingBottom: '5px', paddingTop: '5px', fontSize: '30px' }}>Jugadores</th>
                                    <th style={{ paddingRight: '30px', paddingBottom: '5px', paddingTop: '5px', fontSize: '30px' }}>Creador</th>
                                    <th style={{ paddingRight: '30px', paddingBottom: '5px', paddingTop: '5px', fontSize: '30px' }}>Restantes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(matches) && matches.map((match, index) => (
                                    <React.Fragment key={index}>
                                        <tr style={{ borderTop: '2px solid gray', borderBottom: '2px solid gray' }}>
                                            <td style={{ padding: '20px', fontSize: '25px' }}>
                                                {Array.isArray(match.players) && match.players.map((player, playerIndex) => (
                                                    `${player.user.username} ${playerIndex < match.players.length - 1 ? ', ' : ''}`
                                                ))}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '25px' }}>{match.creator.user.username}</td>
                                            <td style={{ padding: '20px', fontSize: '25px' }}>{4 - match.players.length}</td>
                                            <td style={{ padding: '20px', fontSize: '25px' }}>
                                                <button className='start-match-button' onClick={() => joinMatch(match.id)}>Unirse a Partida</button>
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            <Link to='/'>
                <button className='return-button'>Volver</button>
            </Link>
        </div>
    );
}
