import React, { useState, useEffect } from 'react';
import { Navbar, NavbarBrand, NavLink, NavItem, Nav, NavbarText, NavbarToggler, Collapse } from 'reactstrap';
import { Link } from 'react-router-dom';
import tokenService from './services/token.service';
import jwt_decode from "jwt-decode";
import rules from 'frontend/src/static/images/rules.jpg';

function AppNavbar() {
    const [roles, setRoles] = useState([]);
    const [username, setUsername] = useState("");
    const jwt = tokenService.getLocalAccessToken();
    const [collapsed, setCollapsed] = useState(true);

    const toggleNavbar = () => setCollapsed(!collapsed);

    const [showImage, setShowImage] = useState(false);

    useEffect(() => {
        if (jwt) {
            setRoles(jwt_decode(jwt).authorities);
            setUsername(jwt_decode(jwt).sub);
        }
    }, [jwt])

    let adminLinks = <></>;
    let ownerLinks = <></>;
    let userLogout = <></>;
    let publicLinks = <></>;
    let playerLinks = <></>;

    roles.forEach((role) => {
        if (role === "ADMIN") {
            adminLinks = (
                <>                    
                    <NavItem>
                        <NavLink style={{ color: "white" }} tag={Link} to="/users">Usuarios</NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">API Docs</NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink style={{ color: "white" }} tag={Link} to="/developers">Developers</NavLink>
                    </NavItem> 
                </>
            )
        }
        if (role === "PLAYER") {
            playerLinks = (
                <>
                <NavItem>
                    <NavLink style={{ color: "white" }} tag={Link} to="/playerMatches">Mis Partidas</NavLink>
                </NavItem>
                <NavItem>
                <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Planes</NavLink>
                </NavItem>
                <NavItem>
                <NavLink 
                    style={{ color: "white", cursor: "pointer" }} id="rules" onClick={() => setShowImage(!showImage)} > Reglas
                </NavLink>
                </NavItem>
                    {showImage && (
                        <div
                            style={{
                                position: "absolute", 
                                top: "100%", 
                                left: "0", 
                                zIndex: 10, 
                                width: "100%", 
                                height: "auto", 
                                backgroundSize: "cover", 
                                backgroundPosition: "center", 
                                backgroundRepeat: "no-repeat", 
                                padding: "10px", 
                            }} 
                        >
                            <img
                                src={rules} 
                                alt="Reglas"
                                style={{
                                    width: "100%", 
                                    height: "auto",
                                    borderRadius: "8px",
                                }}
                            />
                        </div>
                    )}
                </>
            )
        }
    })

    if (!jwt) {
        publicLinks = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="register" tag={Link} to="/register">Registrarse</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="login" tag={Link} to="/login">Iniciar sesión</NavLink>
                </NavItem>
                
            </>
        )
    } else {
        userLogout = (
            <>
                <NavbarText style={{ color: "white" }} tag={Link} to = "/profileList">{username}</NavbarText>
                <NavItem className="d-flex">
                    <NavLink style={{ color: "white" }} id="logout" tag={Link} to="/logout">Cerrar sesión</NavLink>
                </NavItem>
                
            </>
        )

    }

    return (
        <div>
            <Navbar expand="md" dark color="dark">
                <NavbarBrand href="/">
                    <img alt="logo" src="/logo1-recortado.png" style={{ height: 40, width: 40 }} />
                    <span style={{ marginLeft: '10px' }}>Los Mapas Del Reino</span>
                </NavbarBrand>
                <NavbarToggler onClick={toggleNavbar} className="ms-2" />
                <Collapse isOpen={!collapsed} navbar>
                    <Nav className="me-auto mb-2 mb-lg-0" navbar>
                        {adminLinks}
                        {ownerLinks}
                        {playerLinks}
                    </Nav>
                    <Nav className="ms-auto mb-2 mb-lg-0" navbar>
                        {publicLinks}
                        {userLogout}
                    </Nav>
                </Collapse>
            </Navbar>
        </div>
    );
}

export default AppNavbar;