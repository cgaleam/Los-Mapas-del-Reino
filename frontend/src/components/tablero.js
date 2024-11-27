
import React, {useState, useEffect} from 'react';
import '../App.css';
import { useParams } from 'react-router-dom';
import { HexGrid, Layout, Hexagon, Text, Pattern } from "react-hexgrid";
import '../static/css/tablero/tablero.css';

export default function Tablero() {
  
    const { lobbyId } = useParams(); 
    const [tablero, setTablero] = useState(null);
    const [casillas, setCasillas] = useState([]);

    useEffect(() => {
      
      const simulatedTablero = {
        casillas: [
          { q: 0, r: 0, s: 0 },
          { q: 0, r: -1, s: 1 },
          { q: 1, r: -1, s: 0 },
          { q: 0, r: 1, s: -1 },
          { q: -1, r: 1, s: 0 },
          { q: -1, r: 0, s: 1 },
          { q: 1, r: 0, s: -1 },
          { q: 1, r: 1, s: -1 },
          { q: 2, r: -2, s: 0 },
          { q: 2, r: -1, s: -1 },
          { q: 2, r: 0, s: -2 },
          { q: -2, r: 2, s: 0 },
          { q: -2, r: 1, s: 1 },
          { q: -2, r: 0, s: 2 },
          { q: -1, r: -1, s: 2 },
          { q: -1, r: -2, s: 3 },
          { q: 0, r: -2, s: 2 },
          { q: 1, r: -2, s: 1 },
          { q: 1, r: -3, s: 2 },
          { q: 0, r: 2, s: -2 },
          { q: 1, r: 2, s: -3 },
          { q: 1, r: 2, s: -2 },
        ],
        
      };
      setTablero(simulatedTablero);
    }, []);


    return (
        <div className="tablero-container">
            <h1>Screen del Tablero</h1>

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
                  onClick={() =>
                    console.log(`Click en q:${casilla.q}, r:${casilla.r}, s:${casilla.s}`)
                  }
                />
              ))}
          </Layout>
        </HexGrid>
            </div>
            
                <p>Aquí va el tablero de juego</p>
            </div>
    );
}