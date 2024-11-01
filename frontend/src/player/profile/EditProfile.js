import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button } from "reactstrap";
import tokenService from "../../services/token.service";
import "frontend/src/static/css/player/profile.css";
import getErrorModal from "../../util/getErrorModal";
import useFetchState from "../../util/useFetchState";

const user = tokenService.getUser();
const jwt = tokenService.getLocalAccessToken();

export default function EditProfile() {
  const emptyItem = {
    id: null,
    username: "",
    firstName: "",
    lastName: "",
    email: "",
  };
  
  const navigate = useNavigate();
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const [player, setPlayer] = useFetchState(
    emptyItem,
    `/api/v1/players/user/${user.id}`,
    jwt,
    setMessage,
    setVisible
  );

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setPlayer({ ...player, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    if (!validateEmail(player.email)) {
      setMessage("Correo inválido");
      return;
    }

    const body = {
      username: player.username,
      lastName: player.lastName,
      email: player.email,
      firstName: player.firstName,
    };

    fetch(`/api/v1/players/${player.id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then((res) => {
        if (res.status === 200) {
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
        <div className="custom-form-input">
        <h2>Username:</h2>
          <Input
            type="username"
            required
            name="username"
            id="username"
            value={player.username || ""}
            onChange={handleChange}
          />
        </div>
        <h2>Nombre:</h2>
          <Input
            type="text"
            required
            name="firstName"
            id="firstName"
            value={player.firstName || ""}
            onChange={handleChange}
          />
        </div>
        <div className="hero-div">
        <h2>Apellido:</h2>
          <Input
            type="text"
            required
            name="lastName"
            id="lastName"
            value={player.lastName || ""}
            onChange={handleChange}
          />
        </div>
        <div className="hero-div">
        <h2>Email:</h2>
          <Input
            type="email"
            required
            name="email"
            id="email"
            value={player.email || ""}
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
