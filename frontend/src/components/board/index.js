import React, { useState, useEffect } from 'react';
import '../../App.css';
import { useParams, useNavigate } from 'react-router-dom';
import { HexGrid, Layout, Hexagon, Text } from "react-hexgrid";
import '../../static/css/board/board.css';
import InterrogationModal from "./utils/InterrogationModal";
import getErrorModal from "../../util/getErrorModal";
import tokenService from '../../services/token.service';
import dice_rolling from '../../static/images/components/criterios/dice_rolling.gif';
import dice1 from '../../static/images/components/criterios/dice1.png';
import dice2 from '../../static/images/components/criterios/dice2.png';
import dice3 from '../../static/images/components/criterios/dice3.png';
import dice4 from '../../static/images/components/criterios/dice4.png';
import dice5 from '../../static/images/components/criterios/dice5.png';
import dice6 from '../../static/images/components/criterios/dice6.png';

import bosqueImg from '../../static/images/board/forest.jpg';
import rioImg from '../../static/images/board/river.jpg';
import puebloImg from '../../static/images/board/village.jpg';
import montañaImg from '../../static/images/board/mountain.jpg';
import praderaImg from '../../static/images/board/grassland.jpg';
import castilloImg from '../../static/images/board/castle.jpg';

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
    const [dados, setDados] = useState([]);
    const [visible, setVisible] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [selectedHex, setSelectedHex] = useState(null);
    const [selectedTerritory, setSelectedTerritory] = useState("");
    const [esCreador, setEsCreador] = useState(false);
    const [length, setLength] = useState(false);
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
    const navigate = useNavigate();

    const handleLeaveMatch = async () => {
        navigate('/');
    };

    const lanzarDado1 = () => {
        if (hasRolled1) return;
        setIsRolling1(true);
        setTimeout(() => {
            setDado1(Math.floor(Math.random() * 6) + 1);
            setIsRolling1(false);
            setHasRolled1(true);
        }, 3000);
    };

    const lanzarDado2 = () => {
        if (hasRolled2) return;
        setIsRolling2(true);
        setTimeout(() => {
            setDado2(Math.floor(Math.random() * 6) + 1);
            setIsRolling2(false);
            setHasRolled2(true);
        }, 3000);
    };

    const lanzarDado3 = () => {
        if (hasRolled3) return;
        setIsRolling3(true);
        setTimeout(() => {
            setDado3(Math.floor(Math.random() * 6) + 1);
            setIsRolling3(false);
            setHasRolled3(true);
        }, 3000);
    };

    const lanzarDado4 = () => {
        if (hasRolled4) return;
        setIsRolling4(true);
        setTimeout(() => {
            setDado4(Math.floor(Math.random() * 6) + 1);
            setIsRolling4(false);
            setHasRolled4(true);
        }, 3000);
    };

    const lanzarDado5 = () => {
        if (hasRolled5) return;
        setIsRolling5(true);
        setTimeout(() => {
            setDado5(Math.floor(Math.random() * 6) + 1);
            setIsRolling5(false);
            setHasRolled5(true);
        }, 3000);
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

    useEffect(() => {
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
                    setEsCreador(Number(data.creator.id) === Number(playerId));
                    setLength(data.players.length)
                    setCriteriaA1(data.criteriaA1)
                    setCriteriaA2(data.criteriaA2)
                    setCriteriaB1(data.criteriaB1)
                    setCriteriaB2(data.criteriaB2)
                } else {
                    console.error("Error al obtener los datos del match:", response.statusText);
                }
            } catch (error) {
                console.error("Error al realizar el fetch del match:", error);
            }
        };

        fetchMatchData();
    }, [matchId, playerId]);

    const handleHexClick = (q, r, s) => {
        console.log(`Click en q:${q}, r:${r}, s:${s}`);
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
        if (!selectedHex || !selectedTerritory) return;

        if (isNeighborOccupied(selectedHex.q, selectedHex.r, selectedHex.s) || tablero.casillas.every((casilla) => !casilla.territorio)) {
            setTablero((prevTablero) => {
                const updatedCasillas = prevTablero.casillas.map((casilla) => {
                    if (
                        casilla.q === selectedHex.q &&
                        casilla.r === selectedHex.r &&
                        casilla.s === selectedHex.s
                    ) {
                        return { ...casilla, territorio: selectedTerritory };
                    }
                    return casilla;
                });
                return { ...prevTablero, casillas: updatedCasillas };
            });

            setSelectedHex(null);
            setSelectedTerritory("");
        } else {
            alert("Debes seleccionar una casilla adyacente a un territorio ya asignado.");
        }
    };

    const tirarDadosIniciales = () => {
        const nuevosDados = Array.from({ length: length }, () => Math.ceil(Math.random() * 6));
        setDados(nuevosDados);
        console.log("Dados iniciales lanzados:", nuevosDados);
    };

    const hayTerritoriosAsignados = () => {
        return tablero?.casillas.some(casilla => casilla.territorio);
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

            {esCreador && !hayTerritoriosAsignados() && (
                <div className='dados'>
                    <div className='elements-container'>
                        <div className='imagenes'>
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
                            {isRolling4 ? (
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
                            )}
                            {isRolling5 ? (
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
                            )}
                        </div>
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
                    <label>
                        Coordenada Q:
                        <input
                            type="number"
                            value={selectedHex?.q || ""}
                            readOnly
                            placeholder="Selecciona una casilla"
                        />
                    </label>
                    <label>
                        Coordenada R:
                        <input
                            type="number"
                            value={selectedHex?.r || ""}
                            readOnly
                            placeholder="Selecciona una casilla"
                        />
                    </label>
                    <label>
                        Coordenada S:
                        <input
                            type="number"
                            value={selectedHex?.s || ""}
                            readOnly
                            placeholder="Selecciona una casilla"
                        />
                    </label>
                    <label>
                        Territorio:
                        <select
                            value={selectedTerritory}
                            onChange={(e) => setSelectedTerritory(e.target.value)}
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
                    <button type="submit">Asignar Territorio</button>
                </form>
            </div>
        </div>
    );
}