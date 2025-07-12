import "../../static/css/player/statistics.css"
import { useEffect, useState } from "react";
import tokenService from '../../services/token.service';

export default function Statistics() {


    const [matches, setMatches] = useState(null);
    const user = tokenService.getUser();
    const [winnedMatches, setWinnedMatches] = useState(0);

    useEffect(() => {
        async function fetchMatches() {
            const jwt = tokenService.getLocalAccessToken();
            const matchesFinishedResponse = await fetch(`/api/v1/matches/finished`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const matchesFinishedData = await matchesFinishedResponse.json();
            setMatches(matchesFinishedData);
        }
        fetchMatches();
    }, []);

    useEffect(() => {
        if (!matches || matches.length === 0) return;

        let winCount = 0;
        for (let i = 0; i < matches.length; i++) {
            for (let j = 0; j < matches[i].winners.length; j++) {
                if (matches[i].winners[j].user.id === user.id) {
                    winCount++;
                }
            }
        }
        setWinnedMatches(winCount);
    }, [matches, user.id]);



    return (
        <div className="body">
            <div className="estadisticas">
                <p>Partidas totales: {matches ? matches.length : 0 }</p>
                <p>Partidas ganadas: {winnedMatches}</p>
            </div>
            <div className="logros">
                <p>Primera prueba logros</p>
            </div>
        </div>
    );
}