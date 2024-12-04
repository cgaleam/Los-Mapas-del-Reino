import React from "react";
import { Route, Routes } from "react-router-dom";
import jwt_decode from "jwt-decode";
import { ErrorBoundary } from "react-error-boundary";
import AppNavbar from "./AppNavbar";
import Home from "./home";
import PrivateRoute from "./privateRoute";
import Register from "./auth/register";
import Login from "./auth/login";
import Logout from "./auth/logout";
import PlanList from "./public/plan";
import tokenService from "./services/token.service";
import UserListAdmin from "./admin/users/UserListAdmin";
import UserEditAdmin from "./admin/users/UserEditAdmin";
import SwaggerDocs from "./public/swagger";
import JoinLobby from "./lobby/JoinLobby";
import MatchList from "./match";
import PrivateRoute from "./privateRoute";
import PlanList from "./public/plan";
import PlayerMatches from "./player/matches";
import Tablero from "./components/tablero/tablero";
import Lobby from "./lobby/Lobby"
import ProfileList from "./player/profile/ProfileList"
import DeveloperList from "./developers";
import EditProfile from "./player/profile/EditProfile";
import Criterios from "./components/criterios/criterios";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  )
}

function App() {
  const jwt = tokenService.getLocalAccessToken();
  let roles = []
  if (jwt) {
    roles = getRolesFromJWT(jwt);
  }

  function getRolesFromJWT(jwt) {
    return jwt_decode(jwt).authorities;
  }

  let adminRoutes = <></>;
  let ownerRoutes = <></>;
  let userRoutes = <></>;
  let vetRoutes = <></>;
  let publicRoutes = <></>;

  roles.forEach((role) => {
    if (role === "ADMIN") {
      adminRoutes = (
        <>
          <Route path="/users" exact={true} element={<PrivateRoute><UserListAdmin /></PrivateRoute>} />
          <Route path="/users/:username" exact={true} element={<PrivateRoute><UserEditAdmin /></PrivateRoute>} />          
        </>)
    }
    if (role === "PLAYER") {
      ownerRoutes = (
        <>
          
        </>)
    }    
  })
  if (!jwt) {
    publicRoutes = (
      <>        
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </>
    )
  } else {
    userRoutes = (
      <>
        {/* <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} /> */}        
        <Route path="/logout" element={<Logout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/matches" element={<PrivateRoute><MatchList/></PrivateRoute>} />
      </>
    )
  }

  return (
    <div>
      <ErrorBoundary FallbackComponent={ErrorFallback} >
        <AppNavbar />
        <Routes>
          <Route path="/" exact={true} element={<Home />} />
          <Route path="/plans" element={<PlanList />} />
          <Route path="/docs" element={<SwaggerDocs />} />
          <Route path="/matches/started" element={<StartedMatchesList/>}/>
          <Route path="/matches/finished" element={<FinishedMatchesList/>}/>
          {/* <Route path="/tablero/:lobbyId" element={<Tablero />} /> */}
          <Route path="/tablero" element={<Tablero />} />
          <Route path="/criterios" element={<Criterios />} />
          <Route path="/lobbies/:lobbyId" element={<Lobby />} />
          <Route path="/joinLobby" element={<JoinLobby />} />
          <Route path="/profileList" element={<ProfileList />} />
          <Route path="/editProfile" element={<EditProfile />} />
          {publicRoutes}
          {userRoutes}
          {adminRoutes}
          {ownerRoutes}
          {vetRoutes}
        </Routes>
      </ErrorBoundary>
    </div>
  );
}

export default App;
