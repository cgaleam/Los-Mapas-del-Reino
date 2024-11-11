import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import tokenService from '../../../services/token.service';
import '../../../App.css';
import '../../../static/css/matchList/matchList.css';

export default function FinishedMatchesList() {
    const [finishedMatches, setFinishedMatches] = useState([]);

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

    return (
        <div className="matchList-page-container">
            <h1>Partidas terminadas</h1>
            {finishedMatches.length === 0 && <h2>No se han jugado partidas aún</h2>}
            {finishedMatches.length > 0 && (
                <div className="hero-div">
                    <div className="scrollable-div">
                        <table className="custom-table">
                            <thead>
                                <tr className="table-header">
                                    <th>Jugadores</th>
                                    <th>Creador</th>
                                    <th>Ganador</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(finishedMatches) && finishedMatches.map((match, index) => (
                                    <React.Fragment key={index}>
                                        <tr className="table-row">
                                            <td className="table-items">
                                                {Array.isArray(match.players) && match.players.map((player, playerIndex) => (
                                                    `${player.firstName} ${player.lastName}${playerIndex < match.players.length - 1 ? ', ' : ''}`
                                                ))}
                                            </td>
                                            <td className="table-items">
                                                {match.creator.firstName} {match.creator.lastName}
                                            </td>
                                            <td className="table-items">
                                                {match.winner.firstName} {match.winner.lastName}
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
                <button className="return-button">Volver</button>
            </Link>
        </div>
    );
}
