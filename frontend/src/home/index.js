import React from 'react';
import '../App.css';
import '../static/css/home/home.css'; 
import logo from '../static/images/LMDR.jpg';

export default function Home(){
    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Bienvenido a</h1>
                <img src={logo}/>
                <h3>¡A por la Victoria!</h3>                
            </div>
        </div>
    );
}