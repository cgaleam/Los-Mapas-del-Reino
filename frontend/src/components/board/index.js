import React, { useState, useEffect } from 'react';
import '../../App.css';
import { useParams } from 'react-router-dom';
import { HexGrid, Layout, Hexagon, Text } from "react-hexgrid";
import '../../static/css/board/board.css';
import InterrogationModal from "./utils/InterrogationModal";
import getErrorModal from "../../util/getErrorModal";

export default function Tablero(
    {
        onClose,
        idTablero,
    }
) {
    const { lobbyId } = useParams(); 
    const [tablero, setTablero] = useState(null);
    const [hoveredHex, setHoveredHex] = useState(null);
    const [dados, setDados] = useState([]);
    const [poderMasMenos, setPoderMasMenos] = useState(0);
    const [visible, setVisible] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const modal = getErrorModal(setVisible, visible, errorMessage);
    const [dado1, setDado1] = useState(null);
    const [dado2, setDado2] = useState(null);
    const [dado3, setDado3] = useState(null);
    const [dado4, setDado4] = useState(null);
    const [poderInterrogacion, setPoderInterrogacion] = useState(false);
    const [boardId, setBoardId] = useState(null);

    const [selectedHex, setSelectedHex] = useState(null);
    const [selectedTerritory, setSelectedTerritory] = useState("");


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

    
    //poder masmenos
    const handleIncrement = (index) => {
        if (poderMasMenos > 0) {
            const nuevosDados = [...dados];
            nuevosDados[index] += 1;
            setDados(nuevosDados);
            setPoderMasMenos(poderMasMenos - 1);
        }
    };

    const handleDecrement = (index) => {
        if (poderMasMenos > 0 && dados[index] > 1) {
            const nuevosDados = [...dados];
            nuevosDados[index] -= 1;
            setDados(nuevosDados);
            setPoderMasMenos(poderMasMenos - 1);
        }
    };
    
    //   function buttonsPerDices(dados) {
    //     if (tableroLleno === true && poderMasMenos === 0) {
    //       return (
    //         <button className="tile-button" onClick={() => modifyDices(0)}>
    //           No puedes colocar más casillas, anuncia que has terminado
    //         </button>
    //       );
    //     } else {
    //       return (
    //         <div
    //           style={{
    //             display: "flex",
    //             flexWrap: "wrap",
    //             justifyContent: "center",
    //           }}
    //         >
    //           {dados.map((valorDado, index) => (
    //             <div
    //               key={index}
    //               style={{
    //                 display: "flex",
    //                 flexDirection: "column",
    //                 alignItems: "center",
    //                 margin: "10px",
    //               }}
    //             >
    //               <button
    //                 className="tile-button"
    //                 onClick={() => modifyDices(valorDado)}
    //                 style={{ marginBottom: "10px" }}
    //               >
    //                 {valorDado}
    //               </button>
    //               <div>
    //                 {poderMasMenos > 0 && (
    //                   <button
    //                     className="increment-button "
    //                     onClick={() => handleIncrement(index)}
    //                     style={{ marginRight: "5px" }}
    //                   >
    //                     +
    //                   </button>
    //                 )}
    //                 {poderMasMenos > 0 && valorDado > 1 && (
    //                   <button
    //                     className="decrement-button"
    //                     onClick={() => handleDecrement(index)}
    //                   >
    //                     -
    //                   </button>
    //                 )}
    //               </div>
    //             </div>
    //           ))}
    //         </div>
    //       );
    //     }
    //   }

    // function modifyDices(dado) {
    //     if (casillasDisponibles < dado) {
    //       showError("No puedes colocar más casillas de las disponibles");
    //       setVisible(true);
    //     } else {
    //       setNumeroCasillasSeleccionado(dado);
    //       setPuedeElegir(false);
    //       // Encuentra el índice del primer dado que coincide con el valor dado
    
    //       // Si se encontró un dado que coincide, elimínalo
    //       if (isActive === true) {
    //         const index = dados.findIndex((valorDado) => valorDado === dado);
    //         if (index !== -1) {
    //           dados.splice(index, 1);
    //         }
    //       }
    //     }
    //   }

    const handleHexClick = (q, r, s) => {
        console.log(`Click en q:${q}, r:${r}, s:${s}`);
        setSelectedHex({ q, r, s });
    };

    const handleAssignTerritory = () => {
        if (selectedHex && selectedTerritory) {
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
        }
    };

    return (
        <div className="board-container">
            <p>Código de la lobby: <strong>{lobbyId}</strong></p>
            {modal}

            <div>
                <InterrogationModal
                    visible={poderInterrogacion}
                    onClose={() => setPoderInterrogacion(false)}
                    dado1={dado1}
                    dado2={dado2}
                    dado3={dado3}
                    dado4={dado4}
                    idTablero={boardId}
                />
            </div>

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
                    <button type="submit" disabled={!selectedHex || !selectedTerritory}>
                        Asignar Territorio
                    </button>
                </form>
            </div>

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
                                    <Text className="hexagon-text">
                                    {casilla?.territorio 
                                      ? casilla.territorio 
                                      : (casilla?.tipoCasilla === "POWER_INTERROGATION" && "❓") ||
                                        (casilla?.tipoCasilla === "POWER_PLUSMINUS" && "+1 / -1")}
                                  </Text>
                                )}
                            </Hexagon>

                        ))}
                    </Layout>
                </HexGrid>
            </div>
        </div>
    );
}
