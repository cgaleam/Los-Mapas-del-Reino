import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button } from "reactstrap";
import tokenService from "../../services/token.service";
import "../../static/css/player/profile.css";
import getErrorModal from "../../util/getErrorModal";
import useFetchState from "../../util/useFetchState";

const user = tokenService.getUser();
const jwt = tokenService.getLocalAccessToken();

export default function EditProfile() {
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const [player, setPlayer] = useFetchState(
    { username: "", firstName: "", lastName: "", email: "" },
    `/api/v1/players/user/${user.id}`,
    jwt,
    setMessage,
    setVisible
  );

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "username") {
      user.username = value;
    } else {
      setPlayer((prevPlayer) => ({ ...prevPlayer, [name]: value }));
    }
  };

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    const body = { ...player };

    fetch(`/api/v1/players/${player.id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then((res) => {
        if (res.ok) {
          navigate("/profileList");
        } else {
          throw new Error("Error al actualizar el perfil");
        }
      })
      .catch((err) => {
        setMessage(err.message);
      });
  }

  const modal = getErrorModal(setVisible, visible, message);

  return (
    <div className="perfil-page-container">
      <h1>Editar Perfil</h1>
      {modal}
      <Form onSubmit={handleSubmit}>
        <div className="hero-div">
          <h2>Username:</h2>
          <Input
            type="text"
            required
            name="username"
            id="username"
            value={user.username || ""}
            onChange={handleChange}
          />
          <h2>Nombre:</h2>
          <Input
            type="text"
            required
            name="firstName"
            id="firstName"
            value={player.firstName || ""}
            onChange={handleChange}
          />
          <h2>Apellido:</h2>
          <Input
            type="text"
            required
            name="lastName"
            id="lastName"
            value={player.lastName || ""}
            onChange={handleChange}
          />
          <h2>Email:</h2>
          <Input
            type="email"
            required
            name="email"
            id="email"
            value={player.email || ""}
            onChange={handleChange}
          />
          <h2>Contraseña:</h2>
          <Input
            type="password"
            required
            name="password"
            id="password"
            value={player.user.password || ""}
            onChange={handleChange}
          />
        </div>
        <Button color="primary" type="submit">
          Guardar Cambios
        </Button>
      </Form>
    </div>
  );
}
