import '../static/css/lobby/lobby.css';
import tokenService from '../services/token.service';
import React, { useEffect, useState } from 'react';
import getIdFromUrl from "../util/getIdFromUrl";
import { useNavigate } from 'react-router-dom';
import Modal from './LobbyModal';
import FadeawayMessage from './FadeawayMessage';

export default function Lobby() {
    const user = tokenService.getUser();
    const navigation = useNavigate();
    const welcome = `¡Bienvenido a la sala, ${user.username}!`;
    const jwt = tokenService.getLocalAccessToken();
    const matchId = getIdFromUrl(2);
    const [length, setLength] = useState(0);
    const [players, setPlayers] = useState([]);
    const [match, setMatch] = useState(null);
    const [playerId, setPlayerId] = useState(null);
    const [creatorId, setCreatorId] = useState(null);
    const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedMatch, setSelectedMatch] = useState(null);
    const [messageStack, setMessageStack] = useState([]);
    const lastMessage = messageStack[messageStack.length - 1];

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
                setPlayerId(playerData.id);
            }
        }
        
        fetchPlayer();
    }, []);

    useEffect(() => {
        async function fetchMatch() {
            const matchResponse = await fetch(`/api/v1/matches/${matchId}`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const matchData = await matchResponse.json();
            if (matchData) {
                setMatch(matchData);
            }
        }
        
        fetchMatch();
    }, [matchId]);

    useEffect(() => {
        if (match) {
            setPlayers(match.players);
            setLength(match.players.length());
            setCreatorId(match.creator.id);
        }
    }, [match]);

    async function deleteMatch(matchId) {
        const jwt = tokenService.getLocalAccessToken();
        const deleteMatchResponse = await fetch(`/api/v1/matches/${matchId}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${jwt}`,
                "Content-Type": "application/json"
            },
        });
        if (deleteMatchResponse.ok) {
            navigation(`/`);
        }
    }

    async function startMatch(matchId) {
        const jwt = tokenService.getLocalAccessToken();
        const startMatchResponse = await fetch(`/api/v1/matches/start/${matchId}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${jwt}`,
                "Content-Type": "application/json"
            },
        });
        if (startMatchResponse.ok) {
            navigation(`/match/${matchId}/${tokenService.getUser().id}`);
        }
    }

    const toggleDeleteModal = () => {
        setIsDeleteModalOpen(!isDeleteModalOpen);
    }

    function handleDelete(matchId) {
        setSelectedMatch(matchId);
        toggleDeleteModal();
    }

    return (
        <div className='lobby-page-container'>
            <FadeawayMessage message={lastMessage} />
            <h1>{(match ?? {}).name}</h1>
            <h2>{length < 4 && welcome}</h2>
            {length < 4 && (
                <h2>
                    Esperando a que se unan más jugadores
                    <span className="dot dot1">.</span>
                    <span className="dot dot2">.</span>
                    <span className="dot dot3">.</span>
                </h2>
            )}
            {length === 4 && (
                <h2 style={{ fontSize: '40px' }}>
                    ¡Bienvenidos aventureros!
                </h2>
            )}
            <div className='hero-div'>
                {Array.isArray(players) && players.map((player, playerIndex) => (
                    <div style={{ fontSize: '30px' }} key={playerIndex}>
                        {`${player.firstName} ${player.lastName} (${player.gremio.gremio}) ${player.id === creatorId ? ' ✦' : ''}`}
                    </div>
                ))}
            </div>
            {length > 1 && (
                <h2 className="blinking-text" style={{ fontSize: '35px', paddingTop: '20px' }}>
                    ¡Todo listo para comenzar!
                </h2>
            )}
            <div style={{ flexDirection: 'row' }}>
                {user.id === creatorId && (
                    <button className='lobby-match-button' onClick={() => handleDelete(matchId)}>Eliminar partida</button>
                )}
                {user.id === creatorId && length > 1 && (
                    <button className='lobby-match-button' onClick={() => startMatch(matchId)}>Comenzar partida</button>
                )}
            </div>
            <Modal
                isModalOpen={isDeleteModalOpen}
                toggleModal={toggleDeleteModal}
                onConfirm={() => deleteMatch(selectedMatch)}
            />
        </div>
    );
}

