import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, ButtonGroup, Table } from "reactstrap";
import tokenService from "../../services/token.service";
import "../../static/css/admin/adminPage.css";
import deleteFromList from "../../util/deleteFromList";
import getErrorModal from "../../util/getErrorModal";
import useFetchState from "../../util/useFetchState";

const user = tokenService.getUser();  
const jwt = tokenService.getLocalAccessToken();

export default function ProfileList() {
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const [players, setPlayers] = useFetchState(
    [],
    `/api/v1/players/user/${user.id}`,
    jwt,
    setMessage,
    setVisible
  );
  const [alerts, setAlerts] = useState([]);

  const playerList = players.map((player) => {
    return (
      <tr key={player.id}>
        <td>{player.firstName}</td>
        <td>{player.lastName}</td>
        <td>{player.email}</td>
        <td>
          <ButtonGroup>
            <Button
              size="sm"
              color="primary"
              aria-label={"edit-" + player.id}
              tag={Link}
              to={"/players/" + player.id}
            >
              Edit
            </Button>
            <Button
              size="sm"
              color="danger"
              aria-label={"delete-" + user.id}
              onClick={() =>
                deleteFromList(
                  `/api/v1/players/user/${user.id}`,
                  player.id,
                  [players, setPlayers],
                  [alerts, setAlerts],
                  setMessage,
                  setVisible
                )
              }
            >
              Delete
            </Button>
          </ButtonGroup>
        </td>
      </tr>
    );
  });
  const modal = getErrorModal(setVisible, visible, message);

  return (
    <div className="admin-page-container">
      <h1 className="text-center">Perfil</h1>
      <div className="hero-div">
          <h2> Nombre: </h2>
          <h3> {players.firstName} </h3>
          <h2> Apellido: </h2>
          <h3> {players.lastName} </h3>
          <h2> Email: </h2>
          <h3> {players.email} </h3>
      </div>
      <Button color="success" tag={Link} to="/EditProfile">
        Edit
      </Button>
    </div>
  );
}
