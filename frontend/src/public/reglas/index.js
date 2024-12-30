import React from "react";
import "../../static/css/public/reglas/reglas.css";
import reglasOriginales from "../../static/images/reglas/reglas.jpg";

export default function Reglas() {
    return (
        <div className="container">
            <div className="text">
                <h1>Preparación</h1>
                <p>
                    Se deben
                    tener también tantos dados como la cantidad de jugadores más uno.
                    El juego tiene 12 criterios de puntuación numerados
                    del 1 al 12 en area derecha de la hoja, en cada partida
                    solo se usan 4 criterios comunes a todos los jugadores los cuales se
                    sortean al azar. Para esto se deben lanzar 2 dados por el sector A y 2
                    por el sector B (en el caso en que un numero se repita en un sector se
                    debe lanzar el dado nuevamente). El objetivo del juego es obtener la
                    mayor cantidad de puntaje al final de la partida siguiendo los 4
                    criterios que quedaron seleccionados. Los criterios que no quedaron
                    seleccionados no se tienen en cuenta durante la partida.
                </p>
                <h1>Ronda de juego</h1>
                <p>
                    El juego se desarrolla a lo largo de varias rondas de juego. Al
                    principio de cada ronda se toman tantos dados como jugadores más
                    uno. El anfitrión comienza la primera ronda de juego, en
                    las rondas siguientes comenzará el jugador situado a la izquierda del
                    último que comenzó. (cambiar)
                </p>
                <h1>Turno de juego</h1>
                <p>
                    En cada turno todos los jugadores deberán dibujar símbolos de un
                    tipo de territorio en su mapa (uno por hexágono), habrá un
                    JUGADOR ACTIVO (sería el jugador en turno) y todos los demás
                    serán considerados JUGADORES PASIVOS.
                    En su turno, el JUGADOR ACTIVO debe:</p>
                <p>1) lanzar los dados disponibles en el centro de la mesa</p>
                <p>2) decidir qué territorio es el que se va a dibujar y anunciarlo a todos los jugadores</p>
                <p>3) luego debe escoger un dado de los disponibles y apartarlo hacia su zona de
                    juego (este dado representa la cantidad de territorios que va a dibujar del tipo elegido).</p>
                <p>Luego los JUGADORES PASIVOS deben escoger un número entre
                    los dados sobrantes de la mesa pero sin retirarlos, varios jugadores
                    pueden elegir el mismo número. Entonces de manera simultánea
                    cada jugador (activos y pasivos) debe dibujar en su mapa tantos
                    símbolos del territorio elegido por el JUGADOR ACTIVO como el
                    número que cada uno eligió en su dado.
                    Luego el turno pasa al jugador de la izquierda (quien ahora será
                    JUGADOR ACTIVO), este debe tomar los dados restantes de la mesa
                    (el que fue apartado previamente ya no se usa) y lanzarlos
                    nuevamente. Luego se repite el proceso descripto anteriormente.
                </p>
                <h1>Fin de la ronda</h1>
                <p>
                    Cuando el último jugador termina su turno y solo queda un dado en
                    juego se termina la ronda. Para comenzar una nueva se deben tomar
                    nuevamente todos los dados (o sea la cantidad de jugadores más
                    uno).
                </p>
                <h1>Reglas para dibujar</h1>
                <p>
                    Al elegir un tipo de territorio (cuando le toca decidir en su turno), el
                    JUGADOR ACTIVO debe tachar un uso en su hoja (esto solo hace
                    solo el JUGADOR ACTIVO). De acuerdo al número de jugadores
                    cada uno dispone de una cantidad limitada de usos para cada tipo de
                    territorio (3/2/1 para 2/3/4 jugadores). Si un jugador no dispone de
                    usos para un tipo de territorio ya no puede elegirlo cuando sea
                    JUGADOR ACTIVO (puede dibujarlo cuando otro lo elige).
                    El primer territorio de cada turno debe dibujarse conectando con al
                    menos un territorio dibujado previamente (excepto en el primer
                    turno ya que el mapa está en blanco), el resto deben dibujarse
                    agrupados (esto significa que deben conectar siempre con al menos
                    uno dibujado ese mismo turno). Un
                    jugador siempre está obligado a
                    dibujar la cantidad de territorios
                    completa, no es posible dividirlos en
                    grupos ni dibujar menos.
                </p>
                <h1>Poderes</h1>
                <p>Cuando un jugador dibuja cualquier territorio en un casillero que
                    tenga escrito “+1/-1” debe tachar con una sola línea uno de los
                    cuadros de uso de ese poder (esto significa que lo tiene disponible).
                    Este poder se usa para variar el valor de un dado cualquiera en +1 o -1
                    después de haberlo elegido para dibujar. La modificación solo sirve
                    para ese momento y se aplica solo al jugador que usó el poder. Para
                    indicar el uso de un poder se debe tachar con una segunda línea un
                    casillero donde antes estaba indicado el poder disponible. Es posible
                    gastar más de un “+1/-1” a la vez.
                    El poder “?” se usa obligatoriamente al final del turno en el que el
                    jugador dibuja un territorio en el casillero indicado (de sebe tachar
                    su uso). Este poder sirve para que el jugador calcule en ese momento
                    la puntuación de cualquiera de los 4 criterios en juego. Esta
                    puntuación se suma con el resto al final del juego, debe anotarla en
                    el casillero indicado con ? en la zona de puntuación.</p>
                <h1>Fin del juego</h1>
                <p>El juego finaliza cuando uno o más jugadores no pueden dibujar la
                    cantidad de territorios requerida. En ese caso el jugador no dibuja
                    nada y al final de ese turno el juego termina (la ronda no se juega por
                    completo), los jugadores que si puedan dibujar lo hacen. Cada
                    jugador debe contabilizar los puntos otorgados por cada criterio de
                    puntuación y el que sume más puntos será el ganador. En caso de
                    empate se comparte la victoria.</p>
            </div>
            <div className="image">
                <div className="image-wrapper">
                <img src={reglasOriginales} alt="Reglas originales" />
                <p>Reglas originales</p>
                </div>
            </div>
        </div>
    )
}   