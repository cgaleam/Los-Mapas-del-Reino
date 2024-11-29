
import React, {useState, useEffect} from 'react';
import '../App.css';
import { useParams } from 'react-router-dom';
import { HexGrid, Layout, Hexagon, Text, Pattern } from "react-hexgrid";
import '../static/css/board/board.css';

export default function Tablero() {
  
    const { lobbyId } = useParams(); 
    const [tablero, setTablero] = useState(null);     
    const [casillas, setCasillas] = useState([]);
    const [adyacencias, setAdyacencias] = useState([]);
    const [hoveredHex, setHoveredHex] = useState(null);
    

    useEffect(() => {
      const generateHexagonCoordinates = (radius) => {
        const coordinates = [];
        for (let q = -radius; q <= radius; q++) {
          for (let r = Math.max(-radius, -q - radius); r <= Math.min(radius, -q + radius); r++) {
            const s = -q - r;
            coordinates.push({ q, r, s });
          }
        }
        return coordinates;
      };

      const basicTablero = {
        casillas: generateHexagonCoordinates(4),
      };

      setTablero(basicTablero);
    }, []);

    const handleHexClick = (q, r, s) => {
      console.log(`Click en q:${q}, r:${r}, s:${s}`);
      alert(`Click en q:${q}, r:${r}, s:${s}`);
  };

    return (
        <div className="board-container">
            <p>Código de la lobby: <strong>{lobbyId}</strong></p>
          <div className="game-board">
          <HexGrid width={750} height={700}>
          <Layout
            size={{ x: 6, y: 6 }}
            flat={false}
            spacing={1.1}
            origin={{ x: 0, y: 0 }}
          >
            {tablero &&
              tablero.casillas.map((casilla, i) => (
                <Hexagon
                  key={i}
                  q={casilla.q}
                  s={casilla.s}
                  r={casilla.r}
                  fill={casilla.tipoCasilla}
                  className={hoveredHex === i ? 'hexagon-hover' : ''}
                  onMouseEnter={() => setHoveredHex(i)}
                  onMouseLeave={() => setHoveredHex(null)}
                  onClick={() =>handleHexClick(casilla.q, casilla.r, casilla.s)}
                />
              ))}
          </Layout>
        </HexGrid>
          </div>
        </div>
    );
}