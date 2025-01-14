import React, { useEffect, useState } from 'react';
import { Hexagon, HexGrid, Layout, Text } from "react-hexgrid";
import { useNavigate, useParams } from 'react-router-dom';
import '../../App.css';
import tokenService from '../../services/token.service';
import '../../static/css/board/board.css';
import dice1 from '../../static/images/components/criterios/dice1.png';
import dice2 from '../../static/images/components/criterios/dice2.png';
import dice3 from '../../static/images/components/criterios/dice3.png';
import dice4 from '../../static/images/components/criterios/dice4.png';
import dice5 from '../../static/images/components/criterios/dice5.png';
import dice6 from '../../static/images/components/criterios/dice6.png';
import dice_rolling from '../../static/images/components/criterios/dice_rolling.gif';
import getErrorModal from "../../util/getErrorModal";

import castilloImg from '../../static/images/board/castle.jpg';
import bosqueImg from '../../static/images/board/forest.jpg';
import praderaImg from '../../static/images/board/grassland.jpg';
import montañaImg from '../../static/images/board/mountain.jpg';
import rioImg from '../../static/images/board/river.jpg';
import puebloImg from '../../static/images/board/village.jpg';

const territoryImages = {
    bosque: bosqueImg,
    rio: rioImg,
    pueblo: puebloImg,
    montaña: montañaImg,
    pradera: praderaImg,
    castillo: castilloImg,
};

export default function Tablero({
    onClose,
    idTablero
}) {
    const jwt = tokenService.getLocalAccessToken();
    const { matchId, playerId } = useParams();
    const [tablero, setTablero] = useState(null);
    const [hoveredHex, setHoveredHex] = useState(null);
    const [visible, setVisible] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [selectedHex, setSelectedHex] = useState(null);
    const [selectedTerritory, setSelectedTerritory] = useState("");
    const [esCreador, setEsCreador] = useState(false);
    const [length, setLength] = useState(null);
    const [dado1, setDado1] = useState(null);
    const [dado2, setDado2] = useState(null);
    const [dado3, setDado3] = useState(null);
    const [dado4, setDado4] = useState(null);
    const [dado5, setDado5] = useState(null);
    const [isRolling1, setIsRolling1] = useState(false);
    const [isRolling2, setIsRolling2] = useState(false);
    const [isRolling3, setIsRolling3] = useState(false);
    const [isRolling4, setIsRolling4] = useState(false);
    const [isRolling5, setIsRolling5] = useState(false);
    const [hasRolled1, setHasRolled1] = useState(false);
    const [hasRolled2, setHasRolled2] = useState(false);
    const [hasRolled3, setHasRolled3] = useState(false);
    const [hasRolled4, setHasRolled4] = useState(false);
    const [hasRolled5, setHasRolled5] = useState(false);
    const [criteriaA1, setCriteriaA1] = useState(null);
    const [criteriaA2, setCriteriaA2] = useState(null);
    const [criteriaB1, setCriteriaB1] = useState(null);
    const [criteriaB2, setCriteriaB2] = useState(null);
    const [dices, setDices] = useState([null]);
    const [isCurrentActivePlayer, setIsCurrentActivePlayer] = useState(false);
    const [isCurrentPlayerTurn, setIsCurrentPlayerTurn] = useState(false);
    const [matchData, setMatchData] = useState(null);
    const [availableDices, setAvailableDices] = useState([dado1, dado2, dado3, dado4, dado5]);
    const [activePlayerDice, setActivePlayerDice] = useState(null);
    const [numTerritorioASeleccionar, setNumTerritorioASeleccionar] = useState(null);
    const [dadoApartado, setDadoApartado] = useState(false);
    const [showTurnScreen, setShowTurnScreen] = useState(true);
    const [isTurno, setIsTurno] = useState(false);
    const [round, setRound] = useState(0);
    const [jugadores1Dado, setJugadores1Dado] = useState(0);
    const [dadosInicializados, setDadosInicializados] = useState(false);
    const [territoriosColocados, setTerritoriosColocados] = useState(0);
    const [puedeSeleccionarTerritorios, setPuedeSeleccionarTerritorios] = useState(false);
    const [bloquearTerritorio, setBloquearTerritorio] = useState(false);
    const [numPraderasDisponibles, setNumPraderasDisponibles] = useState(0);
    const [numCastillosDisponibles, setNumCastillosDisponibles] = useState(0);
    const [numMontañasDisponibles, setNumMontañasDisponibles] = useState(0);
    const [numPueblosDisponibles, setNumPueblosDisponibles] = useState(0);
    const [numRiosDisponibles, setNumRiosDisponibles] = useState(0);
    const [numBosquesDisponibles, setNumBosquesDisponibles] = useState(0);
    const [numTerritoriosInicializados, setNumTerritoriosInicializados] = useState(false);

    useEffect(() => {
        if (matchData && !numTerritoriosInicializados) {
            const numPlayers = matchData.players.length;
            if(numPlayers == 4){
                setNumPraderasDisponibles(1);
                setNumCastillosDisponibles(1);
                setNumMontañasDisponibles(1);
                setNumPueblosDisponibles(1);
                setNumRiosDisponibles(1);
                setNumBosquesDisponibles(1);
            }else if(numPlayers == 3){
                setNumPraderasDisponibles(2);
                setNumCastillosDisponibles(2);
                setNumMontañasDisponibles(2);
                setNumPueblosDisponibles(2);
                setNumRiosDisponibles(2);
                setNumBosquesDisponibles(2);
            }else if(numPlayers == 2){
                setNumPraderasDisponibles(3);
                setNumCastillosDisponibles(3);
                setNumMontañasDisponibles(3);
                setNumPueblosDisponibles(3);
                setNumRiosDisponibles(3);
                setNumBosquesDisponibles(3);
            }
        setNumTerritoriosInicializados(true);
        }
    }, [matchData]);

    const handleStartTurn = () => {
        setShowTurnScreen(false);
        setDadosInicializados(true);
    };

    const navigate = useNavigate();

    const handleLeaveMatch = async () => {
        navigate('/');
    };


    const lanzarDado1 = () => {
        if (dadoApartado) {
            return;
        }
        if (hasRolled1) {
            setNumTerritorioASeleccionar(dado1);
            setDado1(0);
            setDadoApartado(true);
            setPuedeSeleccionarTerritorios(true);
            return;
        }
        setSelectedTerritory("");
        setIsRolling1(true);
        setTimeout(() => {
            setDado1(Math.floor(Math.random() * 6) + 1);
            setIsRolling1(false);
            setHasRolled1(true);
        }, 1000);
    };

    const lanzarDado2 = () => {
        if (dadoApartado) {
            return;
        }
        if (hasRolled2) {
            setNumTerritorioASeleccionar(dado2);
            setDado2(0);
            setDadoApartado(true);
            setPuedeSeleccionarTerritorios(true);
            return;
        }
        setSelectedTerritory("");
        setIsRolling2(true);
        setTimeout(() => {
            setDado2(Math.floor(Math.random() * 6) + 1);
            setIsRolling2(false);
            setHasRolled2(true);
        }, 1000);
    };

    const lanzarDado3 = () => {
        if (dadoApartado) {
            return;
        }
        if (hasRolled3) {
            setNumTerritorioASeleccionar(dado3);
            setDado3(0);
            setDadoApartado(true);
            setPuedeSeleccionarTerritorios(true);
            return;
        }
        setSelectedTerritory("");
        setIsRolling3(true);
        setTimeout(() => {
            setDado3(Math.floor(Math.random() * 6) + 1);
            setIsRolling3(false);
            setHasRolled3(true);
        }, 1000);
    };

    const lanzarDado4 = () => {
        if (dadoApartado) {
            return;
        }
        if (hasRolled4) {
            setNumTerritorioASeleccionar(dado4);
            setDado4(0);
            setDadoApartado(true);
            setPuedeSeleccionarTerritorios(true);
            return;
        }
        setSelectedTerritory("");
        setIsRolling4(true);
        setTimeout(() => {
            setDado4(Math.floor(Math.random() * 6) + 1);
            setIsRolling4(false);
            setHasRolled4(true);
        }, 1000);
    };

    const lanzarDado5 = () => {
        if (dadoApartado) {
            return;
        }
        if (hasRolled5) {
            setNumTerritorioASeleccionar(dado5);
            setDado5(0);
            setDadoApartado(true);
            setPuedeSeleccionarTerritorios(true);
            return;
        }
        setSelectedTerritory("");
        setIsRolling5(true);
        setTimeout(() => {
            setDado5(Math.floor(Math.random() * 6) + 1);
            setIsRolling5(false);
            setHasRolled5(true);
        }, 1000);
    };

    const escogerDado1 = () => {
        setNumTerritorioASeleccionar(dado1);
        setPuedeSeleccionarTerritorios(true);
    };

    const escogerDado2 = () => {
        setNumTerritorioASeleccionar(dado2);
        setPuedeSeleccionarTerritorios(true);
    };

    const escogerDado3 = () => {
        setNumTerritorioASeleccionar(dado3);
        setPuedeSeleccionarTerritorios(true);
    };

    const escogerDado4 = () => {
        setNumTerritorioASeleccionar(dado4);
        setPuedeSeleccionarTerritorios(true);
    };

    const escogerDado5 = () => {
        setNumTerritorioASeleccionar(dado5);
        setPuedeSeleccionarTerritorios(true);
    };

    const modal = getErrorModal(setVisible, visible, errorMessage);

    useEffect(() => {
        const generateHexagonCoordinates = (radius) => {
            const coordinates = [];
            for (let q = -radius; q <= radius; q++) {
                for (let r = Math.max(-radius, -q - radius); r <= Math.min(radius, -q + radius); r++) {
                    const s = -q - r;
                    let tipoCasilla = "EMPTY";

                    // Reglas para tipo de casilla
                    if (q === 0 && r === 0 && s === 0) {
                        tipoCasilla = "POWER_INTERROGATION";
                    } else if (
                        (q === 0 && r === -3 && s === 3) ||
                        (q === 3 && r === -3 && s === 0) ||
                        (q === -3 && r === 3 && s === 0) ||
                        (q === 0 && r === 3 && s === -3)
                    ) {
                        tipoCasilla = "POWER_PLUSMINUS";
                    }

                    coordinates.push({ q, r, s, tipoCasilla });
                }
            }
            return coordinates;
        };

        const basicTablero = {
            casillas: generateHexagonCoordinates(4),
        };

        setTablero(basicTablero);
    }, []);

    const fetchMatchData = async () => {
        try {
            const response = await fetch(`/api/v1/matches/${matchId}`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
    
            if (response.ok) {
                const data = await response.json();
    
                console.log("Fetched match data:", data);
    
                setEsCreador(Number(data.creator.id) === Number(playerId));
                setLength(data.players.length);
                setCriteriaA1(data.criteriaA1);
                setCriteriaA2(data.criteriaA2);
                setCriteriaB1(data.criteriaB1);
                setCriteriaB2(data.criteriaB2);
                setDices(data.dice);
                if (data.dice.length === 0) {
                    setDices([null, null, null, null, null]);
                }
                setDadosInicializados(true);
                setIsCurrentPlayerTurn(Number(data.players[data.currentPlayerTurn]?.id) === Number(playerId));
                setIsCurrentActivePlayer(Number(data.players[data.currentActivePlayer]?.id) === Number(playerId));
                setMatchData(data);
                setDado1(dices[0]);
                setDado2(dices[1]);
                setDado3(dices[2]);
                setDado4(dices[3]);
                setDado5(dices[4]);
                setRound(Number(data.round));
                setSelectedTerritory(data.territory);
            } else {
                console.error("Error al obtener los datos del match:", response.statusText);
            }
        } catch (error) {
            console.error("Error al realizar el fetch del match:", error);
        }
    };
    
    const [shouldFetch, setShouldFetch] = useState(true);

    useEffect(() => {
        fetchMatchData();
        if (matchId && playerId && shouldFetch) {
            // Llamada inicial para obtener los datos de la partida
            fetchMatchData();

            // Configurar polling para verificar periódicamente el estado
            const intervalId = setInterval(() => {
                if (isCurrentPlayerTurn) {
                    setShouldFetch(false);
                } else {
                    fetchMatchData();
                }
            }, 1000); // Intervalo de 1 segundo

            // Limpiar el intervalo al desmontar el componente
            return () => clearInterval(intervalId);
        }
    }, [matchId, playerId, isCurrentPlayerTurn, shouldFetch]);

    const nextTurn = async () => {
        try {
            setHasRolled1(false);
            setHasRolled2(false);
            setHasRolled3(false);
            setHasRolled4(false);
            setHasRolled5(false);
            setDadoApartado(false);

            let activePlayer = Number(matchData.currentActivePlayer);
            let currentTurn = Number(matchData.currentPlayerTurn);
            let round = Number(matchData.round);
            const playerCount = matchData.players.length;
            let newActivePlayer = 0;
            let nextTurn = 0;
            let nextRound = null;
            let diceValues = [null, null, null, null, null];
            let newTerritory = selectedTerritory;

            if (playerCount === 2) { // 2 jugadores
                if (round === 0) {  // 2 jugadores - Ronda 0
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, null, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, null, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, null, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        diceValues = [null, null, null, null, null];
                    }
                }

                if (round === 1) { // 2 jugadores - Ronda 1
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, null, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, null, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, null, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        diceValues = [null, null, null, null, null];
                    }
                }
            }

            if (playerCount === 3) {
                if (round === 0) {  // 3 jugadores - Ronda 0
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        diceValues = [null, null, null, null, null];
                    }
                }
                if (round === 1) {  // 3 jugadores - Ronda 1
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        diceValues = [null, null, null, null, null];
                    }
                }
                if (round === 2) {  // 3 jugadores - Ronda 2
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, null];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, null];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, null];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        diceValues = [null, null, null, null, null];
                    }
                }
            }
            if (playerCount === 4) {
                if (round === 0) {  // 4 jugadores - Ronda 0
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 3;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                        if (dado5 === 0) {
                            diceValues = [null, null, null, null, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, null, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, null, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, null, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, null, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 3) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, null, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, null, 0, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, null, null, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, null, 0, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, null, 0, null, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [null, 0, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [null, 0, 0, null, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 3) {
                        newActivePlayer = 3;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 0) {
                        newActivePlayer = 3;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        diceValues = [null, null, null, null, null];
                    }
                }
                if (round === 1) {  // 4 jugadores - Ronda 1
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 3;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                        if (dado5 === 0) {
                            diceValues = [null, null, null, null, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 3) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, null, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, null, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, null, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, null, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 3) {
                        newActivePlayer = 3;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 0) {
                        newActivePlayer = 3;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, null, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, null, 0, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, null, null, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, null, 0, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, null, 0, null, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [null, 0, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [null, 0, 0, null, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        diceValues = [null, null, null, null, null];
                    }
                }
                if (round === 2) {  // 4 jugadores - Ronda 2
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 3;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 3) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 3;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                        if (dado5 === 0) {
                            diceValues = [null, null, null, null, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 3) {
                        newActivePlayer = 3;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 0) {
                        newActivePlayer = 3;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, null, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, null, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, null, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, null, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, null, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, null, 0, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, null, null, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, null, 0, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, null, 0, null, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [null, 0, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [null, 0, 0, null, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        diceValues = [null, null, null, null, null];
                    }
                }
                if (round === 3) {  // 4 jugadores - Ronda 3
                    if (activePlayer === 3 && currentTurn === 3) {
                        newActivePlayer = 3;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 0) {
                        newActivePlayer = 3;
                        nextTurn = 1;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 2;
                        if (dado1 === 0) {
                            diceValues = [0, dado2, dado3, dado4, dado5];
                        }
                        if (dado2 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, dado5];
                        }
                        if (dado3 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, dado5];
                        }
                        if (dado4 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, dado5];
                        }
                        if (dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, dado4, 0];
                        }
                    }
                    if (activePlayer === 3 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 0;
                        if (dado1 === 0) {
                            diceValues = [0, null, null, null, null];
                        }
                        if (dado2 === 0) {
                            diceValues = [null, 0, null, null, null];
                        }
                        if (dado3 === 0) {
                            diceValues = [null, null, 0, null, null];
                        }
                        if (dado4 === 0) {
                            diceValues = [null, null, null, 0, null];
                        }
                        if (dado5 === 0) {
                            diceValues = [null, null, null, null, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 0) {
                        newActivePlayer = 0;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 1) {
                        newActivePlayer = 0;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 2) {
                        newActivePlayer = 0;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, dado3, dado4, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, dado2, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, dado4, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [dado1, 0, 0, dado4, dado5];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, dado3, 0, dado5];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, dado4, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, dado2, 0, 0, dado5];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, dado4, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, dado3, 0, 0];
                        }
                    }
                    if (activePlayer === 0 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0) {
                            diceValues = [0, 0, null, null, null];
                        }
                        if (dado1 === 0 && dado3 === 0) {
                            diceValues = [0, null, 0, null, null];
                        }
                        if (dado1 === 0 && dado4 === 0) {
                            diceValues = [0, null, null, 0, null];
                        }
                        if (dado1 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, null, 0];
                        }
                        if (dado2 === 0 && dado3 === 0) {
                            diceValues = [null, 0, 0, null, null];
                        }
                        if (dado2 === 0 && dado4 === 0) {
                            diceValues = [null, 0, null, 0, null];
                        }
                        if (dado2 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, null, 0];
                        }
                        if (dado3 === 0 && dado4 === 0) {
                            diceValues = [null, null, 0, 0, null];
                        }
                        if (dado3 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, null, 0];
                        }
                        if (dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, null, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 1) {
                        newActivePlayer = 1;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 2) {
                        newActivePlayer = 1;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 3) {
                        newActivePlayer = 1;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, dado4, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, dado3, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, dado4, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, dado2, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, dado3, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [dado1, 0, 0, 0, dado5];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, dado4, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, dado3, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, dado2, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 1 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 2;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0) {
                            diceValues = [0, 0, 0, null, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0) {
                            diceValues = [0, 0, null, 0, null];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado5 === 0) {
                            diceValues = [0, 0, null, null, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, null, 0, 0, null];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, null, 0, null, 0];
                        }
                        if (dado1 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, null, null, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [null, 0, 0, 0, null];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [null, 0, 0, null, 0];
                        }
                        if (dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, 0, null, 0, 0];
                        }
                        if (dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [null, null, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 2) {
                        newActivePlayer = 2;
                        nextTurn = 3;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 3) {
                        newActivePlayer = 2;
                        nextTurn = 0;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 0) {
                        newActivePlayer = 2;
                        nextTurn = 1;
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado4 === 0) {
                            diceValues = [0, 0, 0, 0, dado5];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado3 === 0 && dado5 === 0) {
                            diceValues = [0, 0, 0, dado4, 0];
                        }
                        if (dado1 === 0 && dado2 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, 0, dado3, 0, 0];
                        }
                        if (dado1 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [0, dado2, 0, 0, 0];
                        }
                        if (dado2 === 0 && dado3 === 0 && dado4 === 0 && dado5 === 0) {
                            diceValues = [dado1, 0, 0, 0, 0];
                        }
                    }
                    if (activePlayer === 2 && currentTurn === 1) {
                        newActivePlayer = 3;
                        nextTurn = 3;
                        diceValues = [null, null, null, null, null];
                    }
                }
            }
            setNumTerritorioASeleccionar(null);

            if (playerCount === 2) {
                if (round === 0) {
                    if (newActivePlayer === 0 && nextTurn === 0) {
                        nextRound = 1;
                        newActivePlayer = 1;
                        nextTurn = 1;
                    } else nextRound = 0;
                }
                if (round === 1) {
                    if (newActivePlayer === 1 && nextTurn === 1) {
                        nextRound = 0;
                        newActivePlayer = 0;
                        nextTurn = 0;
                    } else nextRound = 1;
                }
            }

            if (playerCount === 3) {
                if (round === 0) {
                    if (newActivePlayer === 0 && nextTurn === 0) {
                        nextRound = 1;
                        newActivePlayer = 1;
                        nextTurn = 1;
                    } else nextRound = 0;
                }
                if (round === 1) {
                    if (newActivePlayer === 1 && nextTurn === 1) {
                        nextRound = 2;
                        newActivePlayer = 2;
                        nextTurn = 2;
                    } else nextRound = 1;
                }
                if (round === 2) {
                    if (newActivePlayer === 2 && nextTurn === 2) {
                        nextRound = 0;
                        newActivePlayer = 0;
                        nextTurn = 0;
                    } else nextRound = 2;
                }
            }

            if (playerCount === 4) {
                if (round === 0) {
                    if (newActivePlayer === 0 && nextTurn === 0) {
                        nextRound = 1;
                        newActivePlayer = 1;
                        nextTurn = 1;
                    } else nextRound = 0;
                }
                if (round === 1) {
                    if (newActivePlayer === 1 && nextTurn === 1) {
                        nextRound = 2;
                        newActivePlayer = 2;
                        nextTurn = 2;
                    } else nextRound = 1;
                }
                if (round === 2) {
                    if (newActivePlayer === 2 && nextTurn === 2) {
                        nextRound = 3;
                        newActivePlayer = 3;
                        nextTurn = 3;
                    } else nextRound = 2;
                }
                if (round === 3) {
                    if (newActivePlayer === 3 && nextTurn === 3) {
                        nextRound = 0;
                        newActivePlayer = 0;
                        nextTurn = 0;
                    }
                }
            }


            // Actualizacion del backend
            const response = await fetch(`/api/v1/matches/${matchId}`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    currentActivePlayer: newActivePlayer,
                    currentPlayerTurn: nextTurn,
                    dice: diceValues,
                    round: nextRound,
                    territory: newTerritory,
                }),
            });

            if (!response.ok) {
                throw new Error("Error al avanzar el turno");
            }

            // Refrescar datos de la partida para asegurarnos de que los estados se actualicen correctamente
            const updatedData = await response.json();
            setMatchData(updatedData); // Asegurarte de que el estado tenga los datos más recientes
            await fetchMatchData(); // Refrescar estados derivados como dices, etc.
            console.log("Dados enviados:", diceValues);
            console.log("Territorio asignado:", newTerritory);
            setShowTurnScreen(true);
            setShouldFetch(true);
        } catch (error) {
            console.error("Error al avanzar el turno:", error);
        }
    };


    const handleHexClick = (q, r, s) => {
        console.log(`Click en q:${q}, r:${r}, s:${s}`);
        console.log("Numero de castillos disponibles:", numCastillosDisponibles);
        console.log("Numero de pueblos disponibles:", numPueblosDisponibles);
        console.log("Numero de rios disponibles:", numRiosDisponibles);
        console.log("Numero de bosques disponibles:", numBosquesDisponibles);
        console.log("Numero de montañas disponibles:", numMontañasDisponibles);
        console.log("Numero de praderas disponibles:", numPraderasDisponibles);
        setSelectedHex({ q, r, s });
    };

    const isNeighborOccupied = (q, r, s) => {
        const neighbors = [
            { q: q + 1, r: r - 1, s: s },
            { q: q - 1, r: r + 1, s: s },
            { q: q, r: r - 1, s: s + 1 },
            { q: q, r: r + 1, s: s - 1 },
            { q: q + 1, r: r, s: s - 1 },
            { q: q - 1, r: r, s: s + 1 },
        ];

        return neighbors.some((neighbor) =>
            tablero.casillas.some(
                (casilla) =>
                    casilla.q === neighbor.q &&
                    casilla.r === neighbor.r &&
                    casilla.s === neighbor.s &&
                    casilla.territorio
            )
        );
    };

    const handleAssignTerritory = () => {
        if (!selectedHex || !selectedTerritory || !puedeSeleccionarTerritorios) return;
    
        if (isNeighborOccupied(selectedHex.q, selectedHex.r, selectedHex.s) || tablero.casillas.every((casilla) => !casilla.territorio)) {
            setTablero((prevTablero) => {
                const updatedCasillas = prevTablero.casillas.map((casilla) => {
                    if (
                        casilla.q === selectedHex.q &&
                        casilla.r === selectedHex.r &&
                        casilla.s === selectedHex.s &&
                        !casilla.territorio
                    ) {
                        return { ...casilla, territorio: selectedTerritory };
                    }
                    return casilla;
                });
                return { ...prevTablero, casillas: updatedCasillas };
            });
    
            setTerritoriosColocados(territoriosColocados + 1);
    
            if (territoriosColocados + 1 === numTerritorioASeleccionar) {
                setNumTerritorioASeleccionar(0);
                setTerritoriosColocados(0);
                setSelectedHex(null);
                setPuedeSeleccionarTerritorios(false);
                setBloquearTerritorio(false);
            }else{
                setBloquearTerritorio(true);
            }
            
        } else {
            alert("Debes seleccionar una casilla adyacente a un territorio ya asignado.");
        }
    };

    const handleTerritoryChange = (e) => {
        const selected = e.target.value;
    
        if (selected === "pradera") {
            if (numPraderasDisponibles <= 0) {
                alert("No puedes elegir más praderas");
                return;
            }
            console.log("Antes de restar praderas:", numPraderasDisponibles);
            setNumPraderasDisponibles((prev) => {
                console.log("Después de restar praderas:", prev - 1);
                return prev - 1;
            });
            setSelectedTerritory(selected);
            setBloquearTerritorio(true);
        } else if (selected === "montaña") {
            if (numMontañasDisponibles <= 0) {
                alert("No puedes elegir más montañas");
                return;
            }
            console.log("Antes de restar montañas:", numMontañasDisponibles);
            setNumMontañasDisponibles((prev) => {
                console.log("Después de restar montañas:", prev - 1);
                return prev - 1;
            });
            setSelectedTerritory(selected);
            setBloquearTerritorio(true);
        } else if (selected === "bosque") {
            if (numBosquesDisponibles <= 0) {
                alert("No puedes elegir más bosques");
                return;
            }
            console.log("Antes de restar bosques:", numBosquesDisponibles);
            setNumBosquesDisponibles((prev) => {
                console.log("Después de restar bosques:", prev - 1);
                return prev - 1;
            });
            setSelectedTerritory(selected);
            setBloquearTerritorio(true);
        } else if (selected === "rio") {
            if (numRiosDisponibles <= 0) {
                alert("No puedes elegir más ríos");
                return;
            }
            console.log("Antes de restar ríos:", numRiosDisponibles);
            setNumRiosDisponibles((prev) => {
                console.log("Después de restar ríos:", prev - 1);
                return prev - 1;
            });
            setSelectedTerritory(selected);
            setBloquearTerritorio(true);
        } else if (selected === "castillo") {
            if (numCastillosDisponibles <= 0) {
                alert("No puedes elegir más castillos");
                return;
            }
            console.log("Antes de restar castillos:", numCastillosDisponibles);
            setNumCastillosDisponibles((prev) => {
                console.log("Después de restar castillos:", prev - 1);
                return prev - 1;
            });
            setSelectedTerritory(selected);
            setBloquearTerritorio(true);
        } else if (selected === "pueblo") {
            if (numPueblosDisponibles <= 0) {
                alert("No puedes elegir más pueblos");
                return;
            }
            console.log("Antes de restar pueblos:", numPueblosDisponibles);
            setNumPueblosDisponibles((prev) => {
                console.log("Después de restar pueblos:", prev - 1);
                return prev - 1;
            });
            setSelectedTerritory(selected);
            setBloquearTerritorio(true);
        }
        setSelectedTerritory(selected);
        setBloquearTerritorio(true);
    };

    return (
        <div className="board-container">
            {modal}
            <button onClick={handleLeaveMatch} className="btn-salir">Abandonar Partida</button>
            <div className="game-board">
                <HexGrid width={750} height={700} viewBox="-50 -50 100 100">
                    <Layout
                        size={{ x: 6, y: 6 }}
                        flat={false}
                        spacing={1.1}
                        origin={{ x: 0, y: 0 }}
                    >
                        {tablero && tablero.casillas.map((casilla, i) => (
                            <Hexagon
                                key={i}
                                q={casilla.q}
                                s={casilla.s}
                                r={casilla.r}
                                className={`hexagon ${casilla.territorio ? `territory-${casilla.territorio}` : ""}`}
                                onMouseEnter={() => setHoveredHex(i)}
                                onMouseLeave={() => setHoveredHex(null)}
                                onClick={() => handleHexClick(casilla.q, casilla.r, casilla.s)}
                            >
                                {(casilla.tipoCasilla !== "EMPTY" || casilla.territorio) && (
                                    <g>
                                    {casilla.territorio && (
                                        <image
                                            href={territoryImages[casilla.territorio]}
                                            x="-5"
                                            y="-5"
                                            width="10"
                                            height="10"
                                            //adapta la imagen al hexágono
                                            clipPath="polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"
                                        />
                                    )}
                                    {casilla.tipoCasilla === "POWER_INTERROGATION" && (
                                        <Text className="hexagon-text">❓</Text>
                                    )}
                                    {casilla.tipoCasilla === "POWER_PLUSMINUS" && (
                                        <Text className="hexagon-text">+1 / -1</Text>
                                    )}
                                </g>
                                )}
                            </Hexagon>
                        ))}
                    </Layout>
                </HexGrid>
            </div>

            {showTurnScreen && isCurrentPlayerTurn && (
            <div className="turn-screen">
                <h2>¡Es tu turno!</h2>
                <button onClick={handleStartTurn}>¡Comenzar!</button>
                <p>TERRITORIO A DIBUJAR: {selectedTerritory}</p>
            </div>
            )}

            {!showTurnScreen && isCurrentPlayerTurn && isCurrentActivePlayer && (
                <div className='dados'>
                    <div className='elements-container'>
                        <div className='imagenes'>
                            {/* Dado 1 */}
                            {isRolling1 ? (
                                <img src={dice_rolling} alt="Rolling" className='elemento' />
                            ) : (
                                <>
                                    {(dado1 === null || dado1 === 1) && (
                                        <img src={dice1} alt="Dado 1" onClick={lanzarDado1} className='elemento' />
                                    )}
                                    {dado1 === 2 && (
                                        <img src={dice2} alt="Dado 1" onClick={lanzarDado1} className='elemento' />
                                    )}
                                    {dado1 === 3 && (
                                        <img src={dice3} alt="Dado 1" onClick={lanzarDado1} className='elemento' />
                                    )}
                                    {dado1 === 4 && (
                                        <img src={dice4} alt="Dado 1" onClick={lanzarDado1} className='elemento' />
                                    )}
                                    {dado1 === 5 && (
                                        <img src={dice5} alt="Dado 1" onClick={lanzarDado1} className='elemento' />
                                    )}
                                    {dado1 === 6 && (
                                        <img src={dice6} alt="Dado 1" onClick={lanzarDado1} className='elemento' />
                                    )}
                                </>
                            )}

                            {/* Dado 2 */}
                            {isRolling2 ? (
                                <img src={dice_rolling} alt="Rolling" className='elemento' />
                            ) : (
                                <>
                                    {(dado2 === null || dado2 === 1) && (
                                        <img src={dice1} alt="Dado 2" onClick={lanzarDado2} className='elemento' />
                                    )}
                                    {dado2 === 2 && (
                                        <img src={dice2} alt="Dado 2" onClick={lanzarDado2} className='elemento' />
                                    )}
                                    {dado2 === 3 && (
                                        <img src={dice3} alt="Dado 2" onClick={lanzarDado2} className='elemento' />
                                    )}
                                    {dado2 === 4 && (
                                        <img src={dice4} alt="Dado 2" onClick={lanzarDado2} className='elemento' />
                                    )}
                                    {dado2 === 5 && (
                                        <img src={dice5} alt="Dado 2" onClick={lanzarDado2} className='elemento' />
                                    )}
                                    {dado2 === 6 && (
                                        <img src={dice6} alt="Dado 2" onClick={lanzarDado2} className='elemento' />
                                    )}
                                </>
                            )}

                            {/* Dado 3 */}
                            {isRolling3 ? (
                                <img src={dice_rolling} alt="Rolling" className='elemento' />
                            ) : (
                                <>
                                    {(dado3 === null || dado3 === 1) && (
                                        <img src={dice1} alt="Dado 3" onClick={lanzarDado3} className='elemento' />
                                    )}
                                    {dado3 === 2 && (
                                        <img src={dice2} alt="Dado 3" onClick={lanzarDado3} className='elemento' />
                                    )}
                                    {dado3 === 3 && (
                                        <img src={dice3} alt="Dado 3" onClick={lanzarDado3} className='elemento' />
                                    )}
                                    {dado3 === 4 && (
                                        <img src={dice4} alt="Dado 3" onClick={lanzarDado3} className='elemento' />
                                    )}
                                    {dado3 === 5 && (
                                        <img src={dice5} alt="Dado 3" onClick={lanzarDado3} className='elemento' />
                                    )}
                                    {dado3 === 6 && (
                                        <img src={dice6} alt="Dado 3" onClick={lanzarDado3} className='elemento' />
                                    )}
                                </>
                            )}

                            {/* Dado 4 (se muestra si length >= 3) */}
                            {length >= 3 && (
                                isRolling4 ? (
                                    <img src={dice_rolling} alt="Rolling" className='elemento' />
                                ) : (
                                    <>
                                        {(dado4 === null || dado4 === 1) && (
                                            <img src={dice1} alt="Dado 4" onClick={lanzarDado4} className='elemento' />
                                        )}
                                        {dado4 === 2 && (
                                            <img src={dice2} alt="Dado 4" onClick={lanzarDado4} className='elemento' />
                                        )}
                                        {dado4 === 3 && (
                                            <img src={dice3} alt="Dado 4" onClick={lanzarDado4} className='elemento' />
                                        )}
                                        {dado4 === 4 && (
                                            <img src={dice4} alt="Dado 4" onClick={lanzarDado4} className='elemento' />
                                        )}
                                        {dado4 === 5 && (
                                            <img src={dice5} alt="Dado 4" onClick={lanzarDado4} className='elemento' />
                                        )}
                                        {dado4 === 6 && (
                                            <img src={dice6} alt="Dado 4" onClick={lanzarDado4} className='elemento' />
                                        )}
                                    </>
                                )
                            )}

                            {/* Dado 5 (se muestra si length === 4) */}
                            {length === 4 && (
                                isRolling5 ? (
                                    <img src={dice_rolling} alt="Rolling" className='elemento' />
                                ) : (
                                    <>
                                        {(dado5 === null || dado5 === 1) && (
                                            <img src={dice1} alt="Dado 5" onClick={lanzarDado5} className='elemento' />
                                        )}
                                        {dado5 === 2 && (
                                            <img src={dice2} alt="Dado 5" onClick={lanzarDado5} className='elemento' />
                                        )}
                                        {dado5 === 3 && (
                                            <img src={dice3} alt="Dado 5" onClick={lanzarDado5} className='elemento' />
                                        )}
                                        {dado5 === 4 && (
                                            <img src={dice4} alt="Dado 5" onClick={lanzarDado5} className='elemento' />
                                        )}
                                        {dado5 === 5 && (
                                            <img src={dice5} alt="Dado 5" onClick={lanzarDado5} className='elemento' />
                                        )}
                                        {dado5 === 6 && (
                                            <img src={dice6} alt="Dado 5" onClick={lanzarDado5} className='elemento' />
                                        )}
                                    </>
                                )
                            )}
                        </div>
                        <div>
                            {numTerritorioASeleccionar !== null && territoriosColocados === numTerritorioASeleccionar &&(
                                <button onClick={nextTurn}>Pasar turno</button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {!showTurnScreen && isCurrentPlayerTurn && !isCurrentActivePlayer && (
                <div className='dados'>
                    <div className='elements-container'>
                        <div className='imagenes'>
                            {/* Dado 1 */}
                            {isRolling1 ? (
                                <img src={dice_rolling} alt="Rolling" className='elemento' />
                            ) : (
                                <>
                                    {dices[0] === 1 && (
                                        <img src={dice1} alt="Dado 1" onClick={escogerDado1} className='elemento' />
                                    )}
                                    {dices[0] === 2 && (
                                        <img src={dice2} alt="Dado 1" onClick={escogerDado1} className='elemento' />
                                    )}
                                    {dices[0] === 3 && (
                                        <img src={dice3} alt="Dado 1" onClick={escogerDado1} className='elemento' />
                                    )}
                                    {dices[0] === 4 && (
                                        <img src={dice4} alt="Dado 1" onClick={escogerDado1} className='elemento' />
                                    )}
                                    {dices[0] === 5 && (
                                        <img src={dice5} alt="Dado 1" onClick={escogerDado1} className='elemento' />
                                    )}
                                    {dices[0] === 6 && (
                                        <img src={dice6} alt="Dado 1" onClick={escogerDado1} className='elemento' />
                                    )}
                                </>
                            )}

                            {/* Dado 2 */}
                            {isRolling2 ? (
                                <img src={dice_rolling} alt="Rolling" className='elemento' />
                            ) : (
                                <>
                                    {dices[1] === 1 && (
                                        <img src={dice1} alt="Dado 2" onClick={escogerDado2} className='elemento' />
                                    )}
                                    {dices[1] === 2 && (
                                        <img src={dice2} alt="Dado 2" onClick={escogerDado2} className='elemento' />
                                    )}
                                    {dices[1] === 3 && (
                                        <img src={dice3} alt="Dado 2" onClick={escogerDado2} className='elemento' />
                                    )}
                                    {dices[1] === 4 && (
                                        <img src={dice4} alt="Dado 2" onClick={escogerDado2} className='elemento' />
                                    )}
                                    {dices[1] === 5 && (
                                        <img src={dice5} alt="Dado 2" onClick={escogerDado2} className='elemento' />
                                    )}
                                    {dices[1] === 6 && (
                                        <img src={dice6} alt="Dado 2" onClick={escogerDado2} className='elemento' />
                                    )}
                                </>
                            )}

                            {/* Dado 3 */}
                            {isRolling3 ? (
                                <img src={dice_rolling} alt="Rolling" className='elemento' />
                            ) : (
                                <>
                                    {(dices[2] === null || dices[2] === 1) && (
                                        <img src={dice1} alt="Dado 3" onClick={escogerDado3} className='elemento' />
                                    )}
                                    {dices[2] === 2 && (
                                        <img src={dice2} alt="Dado 3" onClick={escogerDado3} className='elemento' />
                                    )}
                                    {dices[2] === 3 && (
                                        <img src={dice3} alt="Dado 3" onClick={escogerDado3} className='elemento' />
                                    )}
                                    {dices[2] === 4 && (
                                        <img src={dice4} alt="Dado 3" onClick={escogerDado3} className='elemento' />
                                    )}
                                    {dices[2] === 5 && (
                                        <img src={dice5} alt="Dado 3" onClick={escogerDado3} className='elemento' />
                                    )}
                                    {dices[2] === 6 && (
                                        <img src={dice6} alt="Dado 3" onClick={escogerDado3} className='elemento' />
                                    )}
                                </>
                            )}

                            {/* Dado 4 (se muestra si length >= 3) */}
                            {length >= 3 && (
                                isRolling4 ? (
                                    <img src={dice_rolling} alt="Rolling" className='elemento' />
                                ) : (
                                    <>
                                        {dices[3] === 1 && (
                                            <img src={dice1} alt="Dado 4" onClick={escogerDado4} className='elemento' />
                                        )}
                                        {dices[3] === 2 && (
                                            <img src={dice2} alt="Dado 4" onClick={escogerDado4} className='elemento' />
                                        )}
                                        {dices[3] === 3 && (
                                            <img src={dice3} alt="Dado 4" onClick={escogerDado4} className='elemento' />
                                        )}
                                        {dices[3] === 4 && (
                                            <img src={dice4} alt="Dado 4" onClick={escogerDado4} className='elemento' />
                                        )}
                                        {dices[3] === 5 && (
                                            <img src={dice5} alt="Dado 4" onClick={escogerDado4} className='elemento' />
                                        )}
                                        {dices[3] === 6 && (
                                            <img src={dice6} alt="Dado 4" onClick={escogerDado4} className='elemento' />
                                        )}
                                    </>
                                )
                            )}

                            {/* Dado 5 (se muestra si length === 4) */}
                            {length === 4 && (
                                isRolling5 ? (
                                    <img src={dice_rolling} alt="Rolling" className='elemento' />
                                ) : (
                                    <>
                                        {(dices[4] === null || dices[4] === 1) && (
                                            <img src={dice1} alt="Dado 5" onClick={escogerDado5} className='elemento' />
                                        )}
                                        {dices[4] === 2 && (
                                            <img src={dice2} alt="Dado 5" onClick={escogerDado5} className='elemento' />
                                        )}
                                        {dices[4] === 3 && (
                                            <img src={dice3} alt="Dado 5" onClick={escogerDado5} className='elemento' />
                                        )}
                                        {dices[4] === 4 && (
                                            <img src={dice4} alt="Dado 5" onClick={escogerDado5} className='elemento' />
                                        )}
                                        {dices[4] === 5 && (
                                            <img src={dice5} alt="Dado 5" onClick={escogerDado5} className='elemento' />
                                        )}
                                        {dices[4] === 6 && (
                                            <img src={dice6} alt="Dado 5" onClick={escogerDado5} className='elemento' />
                                        )}
                                    </>
                                )
                            )}
                        </div>
                        {numTerritorioASeleccionar !== null && territoriosColocados === numTerritorioASeleccionar &&(
                            <button onClick={nextTurn}>Pasar turno</button>
                        )}
                    </div>
                </div>
            )}

            <p style={{ color: 'white' }}>Criterios: {criteriaA1}, {criteriaA2}, {criteriaB1}, {criteriaB2}</p>

            <div className="form-container">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleAssignTerritory();
                    }}
                >
                    {isCurrentActivePlayer && (
                        <label>
                            Territorio:
                            <select
                                value={selectedTerritory}
                                onChange={handleTerritoryChange}
                                disabled={!puedeSeleccionarTerritorios || bloquearTerritorio || !isCurrentActivePlayer}
                            >
                                <option value="" disabled>
                                    Selecciona un territorio
                                </option>
                                <option value="bosque">Bosque</option>
                                <option value="rio">Río</option>
                                <option value="pueblo">Pueblo</option>
                                <option value="montaña">Montaña</option>
                                <option value="pradera">Pradera</option>
                                <option value="castillo">Castillo</option>
                            </select>
                        </label>
                    )}
                    <button type="submit" disabled={!puedeSeleccionarTerritorios}>Asignar Territorio</button>
                </form>
            </div>
        </div>

    );
}