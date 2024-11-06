import { useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { Button } from "reactstrap";
import tokenService from "../../services/token.service";
import "frontend/src/static/css/player/profile.css";
import getErrorModal from "../../util/getErrorModal";
import useFetchState from "../../util/useFetchState";

const user = tokenService.getUser();
const jwt = tokenService.getLocalAccessToken();

export default function Profile() {
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const [player, setPlayer] = useFetchState({})
  
  useEffect(() => {
    if (!user || !user.id) return;
  
    console.log("User ID:", user.id); // Verifica el ID del usuario
  
    const fetchPlayer = async () => {
      try {
        const response = await fetch(`/api/v1/players/user/${user.id}`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${jwt}`,
            'Content-Type': 'application/json'
          }
        });
  
        if (!response.ok) {
          throw new Error('Error al cargar los datos del jugador');
        }
  
        const data = await response.json();
        setPlayer(data);
      } catch (err) {
        setMessage(err.message);
        setVisible(true);
      }
    };
    fetchPlayer();
  }, [user.id, jwt, setMessage, setVisible]);

  const modal = getErrorModal(setVisible, visible, message);

  return (
    <div className="perfil-page-container">
      <h1 className="text-center">Perfil</h1>
      {modal}
      <div className="hero-div">
        <h2>Nombre:</h2>
        <h3>{player.firstName || ""}</h3>
        <h2>Apellido:</h2>
        <h3>{player.lastName || ""}</h3>
        <h2>Email:</h2>
        <h3>{player.email || ""}</h3>
      </div>
      <Button color="success" tag={Link} to="/editProfile">
        Editar Perfil
      </Button>
    </div>
  );
}
