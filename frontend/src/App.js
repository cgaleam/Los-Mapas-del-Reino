import jwt_decode from "jwt-decode";
import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Route, Routes } from "react-router-dom";
import FinishedMatchesList from "./admin/users/matches/FinishedMatchesList";
import StartedMatchesList from "./admin/users/matches/StartedMatchesList";
import UserEditAdmin from "./admin/users/UserEditAdmin";
import UserListAdmin from "./admin/users/UserListAdmin";
import AppNavbar from "./AppNavbar";
import Login from "./auth/login";
import Logout from "./auth/logout";
import Register from "./auth/register";
import Home from "./home";
import PlanList from "./public/plan";
import tokenService from "./services/token.service";
import UserListAdmin from "./admin/users/UserListAdmin";
import UserEditAdmin from "./admin/users/UserEditAdmin";
import SwaggerDocs from "./public/swagger";
import JoinLobby from "./lobby/JoinLobby";
import MatchList from "./match";
import PrivateRoute from "./privateRoute";
import PlanList from "./public/plan";
import SwaggerDocs from "./public/swagger";
import tokenService from "./services/token.service";
import PlayerMatches from "./player/matches";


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
  let playerRoutes = <></>;
  let userRoutes = <></>;
  let vetRoutes = <></>;
  let publicRoutes = <></>;

  roles.forEach((role) => {
    if (role === "ADMIN") {
      adminRoutes = (
        <>
          <Route path="/users" exact={true} element={<PrivateRoute><UserListAdmin /></PrivateRoute>} />
          <Route path="/users/:username" exact={true} element={<PrivateRoute><UserEditAdmin /></PrivateRoute>} />   
          <Route
            path="/matches/finished"
            exact={true}
            element={
              <PrivateRoute>
                <FinishedMatchesList />
              </PrivateRoute>
            }
          />
          <Route
            path="/matches/started"
            exact={true}
            element={
              <PrivateRoute>
                <StartedMatchesList />
              </PrivateRoute>
            }
          />
        </>)
    }
    if (role === "PLAYER") {
      playerRoutes = (
        <>
         <Route
            path="/playerMatches"
            exact={true}
            element={
              <PrivateRoute>
                <PlayerMatches/>
              </PrivateRoute>
            }
          />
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
          <Route path="/tablero/:lobbyId" element={<Tablero />} />
          <Route path="/lobbies/:lobbyId" element={<Lobby />} />
          <Route path="/joinLobby" element={<JoinLobby />} />
          {publicRoutes}
          {userRoutes}
          {adminRoutes}
          {playerRoutes}
          {vetRoutes}
        </Routes>
      </ErrorBoundary>
    </div>
  );
}

export default App;
