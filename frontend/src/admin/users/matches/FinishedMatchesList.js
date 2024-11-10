import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import tokenService from '../../../services/token.service';
import '../../../App.css';
import '../../../static/css/matchList/matchList.css';

export default function FinishedMatchesList() {

    const [finishedMatches, setFinishedMatches] = useState([]);
    const navigation = useNavigate();
    
    useEffect(() => {
        async function fetchMatches() {
            const jwt = tokenService.getLocalAccessToken();
            const matchesResponse = await fetch(`/api/v1/matches/finished`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const matchesData = await matchesResponse.json();
            if (matchesData) {
                setFinishedMatches(matchesData);
            }
        }
        fetchMatches();
    }, []);

    console.log(finishedMatches);
    
    return (
        <div className="matchList-page-container">
            <h1>Partidas terminadas</h1>
            {finishedMatches.length===0 && <h2>No se han jugado partidas aún</h2>}
            {finishedMatches.length>0 && (
                <div className="hero-div">
                <div className='scrollable-div'>
                    <table style={{
                        maxWidth: '100%',
                        margin: 'auto',
                        tableLayout: 'fixed',
                    }} >
                        <thead>
                            <tr>
                                <th style={{ paddingRight: '30px', paddingBottom: '5px', paddingTop: '5px', fontSize: '30px' }}>Jugadores</th>
                                <th style={{ paddingRight: '30px', paddingBottom: '5px', paddingTop: '5px', fontSize: '30px' }}>Creador</th>                                
                            </tr>
                        </thead>
                        <tbody>
                            {Array.isArray(finishedMatches) && finishedMatches.map((match, index) => (
                                <React.Fragment key={index}>
                                    <tr style={{ borderTop: '2px solid gray', borderBottom: '2px solid gray'}}>
                                        <td style={{ padding: '20px', fontSize: '25px' }}>
                                            {Array.isArray(match.players) && match.players.map((player, playerIndex) => (
                                                `${player.firstName} ${player.lastName}${playerIndex < match.players.length - 1 ? ', ' : ''}`
                                            ))}
                                        </td>
                                        <td style={{ padding: '20px', fontSize: '25px' }}>{match.creator.firstName} {match.creator.lastName}</td>
                                        <td style={{ padding: '20px', fontSize: '25px' }}>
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
                <button className='modal-button'>Volver</button>
            </Link>
        </div>
    );
}