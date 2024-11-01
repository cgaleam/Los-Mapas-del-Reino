import { useState } from "react";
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
  const [player, setPlayer] = useFetchState(
    {},
    `/api/v1/players/user/${user.id}`,
    jwt,
    setMessage,
    setVisible
  );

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
