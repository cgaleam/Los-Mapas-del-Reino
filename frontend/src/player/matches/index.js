import React, { useEffect, useState } from 'react';
import tokenService from '../../services/token.service';
import '../../static/css/player/playerMatches.css'
import { Link } from 'react-router-dom';


export default function PlayerMatches() {
    const [player, setPlayer] = useState({});
    const [playerMatches, setPlayerMatches] = useState([]);
    
    useEffect(() => {
      async function fetchPlayer() {
          const user = tokenService.getUser();
          const jwt = tokenService.getLocalAccessToken();
          
          const playerResponse = await fetch(`/api/v1/players/user/${user.id}`, {
              headers: {
                  Authorization: `Bearer ${jwt}`,
                  "Content-Type": "application/json"
              },
          });
          const playerData = await playerResponse.json();
          if (playerData) {
              setPlayer(playerData);
          }
      }
      
      fetchPlayer();
  }, []);

    useEffect(() => {
        async function fetchMatches() {
            if (player) {
                const jwt = tokenService.getLocalAccessToken();
                const matchesResponse = await fetch(`/api/v1/matches/player/${player.id}`, {
                    headers: {
                        Authorization: `Bearer ${jwt}`,
                        "Content-Type": "application/json"
                    },
                });
                const matchesData = await matchesResponse.json();
                if (matchesData) {
                    setPlayerMatches(matchesData);
                }
            }
        }

        fetchMatches();
    }, [player]); // This effect depends on the player state

    return (
      <div className="playerMatches-page-container">
        <h1>Mis Partidas</h1>
        {playerMatches.length === 0 && <h2>No tienes partidas todavía</h2>}
        {playerMatches.length > 0 && (
          <div className="hero-div">
            <div className="scrollable-div">
              <table
                style={{
                  maxWidth: "100%",
                  margin: "auto",
                  tableLayout: "fixed",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        paddingRight: "30px",
                        paddingBottom: "5px",
                        paddingTop: "5px",
                        fontSize: "30px",
                      }}
                    >
                      Jugadores
                    </th>
                    <th
                      style={{
                        paddingRight: "30px",
                        paddingBottom: "5px",
                        paddingTop: "5px",
                        fontSize: "30px",
                      }}
                    >
                      Inicio
                    </th>
                    <th
                      style={{
                        paddingRight: "30px",
                        paddingBottom: "5px",
                        paddingTop: "5px",
                        fontSize: "30px",
                      }}
                    >
                    Final
                    </th>
                    <th
                      style={{
                        paddingRight: "30px",
                        paddingBottom: "5px",
                        paddingTop: "5px",
                        fontSize: "30px",
                      }}
                    >
                    Creador
                    </th>
                    <th
                      style={{
                        paddingRight: "30px",
                        paddingBottom: "5px",
                        paddingTop: "5px",
                        fontSize: "30px",
                      }}
                    ></th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(playerMatches) &&
                    playerMatches.map((match, index) => (
                        <tr
                          style={{
                            borderTop: "2px solid gray",
                            borderBottom: "2px solid gray",
                          }}
                        >
                          <td style={{ padding: "20px", fontSize: "25px" }}>
                            {Array.isArray(match.players) &&
                              match.players.map(
                                (player, playerIndex) =>
                                  `${player.firstName} ${player.lastName}${
                                    playerIndex < match.players.length - 1
                                      ? ", "
                                      : ""
                                  }`
                              )}
                          </td>
                          <td style={{ padding: "20px", fontSize: "25px" }}>
                            {new Date(match.startDate).toLocaleTimeString(
                              "es-Es",
                              {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                              }
                            )}
                          </td>
                          <td style={{ padding: "20px", fontSize: "25px" }}>
                            {new Date(match.finishDate).toLocaleTimeString(
                              "es-Es",
                              {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                              }
                            )}
                          </td>
                          <td style={{ padding: "20px", fontSize: "25px" }}>
                            {match.creator.firstName}
                          </td>
                        </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        <Link to="/">
          <button className="modal-button">Volver</button>
        </Link>
      </div>
    );
}
