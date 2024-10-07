# Documento de análisis de requisitos del sistema

_Esta es una plantilla que sirve como guía para realizar este entregable. Por favor, mantén las mismas secciones y los contenidos que se indican para poder hacer su revisión más ágil._ 

## Introducción

# Los Mapas del Reino

Los Mapas Del Reino es un juego de mesa de 1 a 4 jugadores, en el que se juegan con n+1 dados siendo n el número de jugadores. El objetivo de este juego es conseguir el máximo número de puntos a raíz de las combinaciones hechas en el panel de juego, estas combinaciones se reglan por una serie de criterios que se eligen al principio de la partida con una tirada de 4 dados. Hay una serie de poderes en el tablero de la partida que tendrán todos los jugadores cuando pasen por ellos, estos son: +/- 1 y el ?, el primero de ellos te suma 1 o -1 a tu elección en la tirada que quiera, asi puede abarcar más o menos celdas a gusto del jugador, el poder de ? suma todas las combinaciones que hay en el tablero hasta el momento y las cuenta y anota en su casilla correspondiente. La partida termina cuando uno o más jugadores no puedan dibujar territorios en celdas, aunque utilice los poderes de +/- 1. Esto puede suceder cuando dicho jugador o jugadores tengan celdas disponibles, pero no tantas como el número del dado escogido, o el tablero completo. El turno se desarrolla sin que el jugador en cuestión pueda dibujar nada, y al final de éste, la partida finalizará.  

[Enlace al vídeo de explicación de las reglas del juego / partida jugada por el grupo](https://youtu.be/3vbqDzdNn9U)

## Historial de versiones

| Fecha      | Versión | Descripción                                                                |
| ---------- | ------- | -------------------------------------------------------------------------- |
| XX/XX/2024 | 0.1.0   | Primera versión del documento
| XX/XX/2024 | 0.2.0   | Primera versión del documento
| 07/10/2024 | 0.2.1   | Revisión de historia de usuario y mockups   

## Tipos de Usuarios / Roles

Jugador: Persona que participa en la partida.

Administrador: Persona que gestiona las partidas y jugadores pero no participa en ellas.

Vamos a englobar jugador y administrador en _usuario_. Por tanto, cuando nombremos a un _usuario_ nos referimos tanto a un administrador como a un jugador.

## Historias de Usuario

A continuación se definen todas las historias de usuario a implementar:

### H1-(ISSUE#42): Registro [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/42]
Como usuario quiero que el sistema me permita registrarme en el juego para poder tener una cuenta.

![H1](./images/H1.jpg)

#### H1+E1: Registro válido 
Como usuario quiero que el sistema me permita registrar una cuenta al introducir un nombre de usuario, contraseña y correo válidos.

#### H1-E1: Registro no válido
Como usuario, quiero que el sistema no me permita registar una cuenta cuando al introducir un nombre de usuario, contraseña y correo no válidos y me especifique qué es incorrecto.

### H2-(ISSUE#45): Inicio Sesión [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/45]
Como usuario, quiero que el sistema me permita poder iniciar sesión con las mismas credenciales con las que me he registrado.

![H2](./images/H2.jpg)

#### H2+E1: Inicio sesión válido 
Como usuario, quiero que cuando introduzca las credenciales correctas el sistema me permita entrar en el juego y me lleve a la pantalla principal.

#### H2-E1: Inicio sesión no válido
Como usuario, quiero que cuando no introduzca las credenciales correctas o me falten datos necesarios para iniciar sesión, el sistema no me permita entrar en el juego y me especifique qué es incorrecto o me indique que el campo es obligatorio.

### H3-(ISSUE#47): Visualizar perfil [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/47]
Como usuario, quiero que el sistema me permita visualizar mi perfil.

![H3](./images/H3.jpg)

### H3+E1:
Como usuario, quiero que cuando pinche en el boton de mi perfil, me lleve a una pantalla donde aparezcan mis datos.

### H4-(ISSUE#48): Editar perfil [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/48]
Como usuario, quiero que el sistema me permita editar mis credenciales.

![H4](./images/H4.jpg)

#### H4+E1: Editar perfil con valores válidos
Como usuario quiero que cuando cambie mis credenciales con valores válidos, estas se actualicen de forma correcta.

#### H4-E1: Editar perfil con valores no válidos
Como usuario quiero que cuando cambie mis credenciales con que no sean valores válidos, el juego me avise que hay datos que no pueden tener esos valores y no se actualice ningun campo hasta que todos sean válidos.

### H5: Cerrar sesión
Como usuario, quiero que el sistema me permita poder cerrar mi sesión, si he iniciado sesión previamente para que nadie mas pueda acceder a mi cuenta.

![H5](./images/H5.jpg)

#### H5+E1: Cerrar sesión correctamente
Como usuario, quiero que si pulso sobre el botón de cerrar sesión se cierre correctamente mi sesión para que deje de aparecer en el juego y se me redirija a la pantalla de inicio.

### H6-(ISSUE#54): Consultar usuarios [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/54]
Como administrador, quiero que el sistema me permita consultar y gestionar la información de los usuarios para llevar un control de todos los usuarios registrados.

![H6](./images/H6.jpg)

#### H6+E1: Consultar usuarios
Como administrador, quiero que cuando pulse en el boton de jugadores registrados se me redirija a una pantalla con un listado de todos los usuarios que se han registrado.

### H7: Crear usuario [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/49]
Como administrador, quiero que el sistema me permita poder crear usuarios para realizar pruebas o posibles necesidades futuras.

![H7](./images/H7.jpg)

#### H7+E1: Crear usuario correctamenrte
Como administrador, al crear un usuario con parámetros válidos, deberá crearse de manera correcta.

#### H7-E1: Crear usuario incorrectamente
Como administrador, al crear un usuario con parámetros no válidos, debera aparecer un error que indique que parámetros son los que impiden la creación del jugador.

### H8-(ISSUE#52): Actualizar usuario [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/52]
Como administrador, quiero poder actualizar usuarios para mantener la información de la cuenta actualizada y reflejar cambios relevantes en los roles, permisos o datos personales de los usuarios.

![H8](./images/H8.jpg)

#### H8+E1: Actualizar usuario correctamente
Como administrador, al actualizar el usuario con nuevos dátos válidos se actualiza correctamente el usuario en la base de datos.

#### H8-E1: Actualizar usuario incorrectamente
Como administrador, al actualizar el usuario con nuevos dátos inválidos no se actualiza correctamente el usuario.

### H9-(ISSUE#53): Eliminar usuario [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/53]
Como administrador, quiero que el sistema me permita eliminar usuarios para que pueda mantener la integridad y seguridad de la plataforma.

![H9](./images/H9.jpg)

#### H9+E1: Eliminar usuario correctamente
Como administrador, al pulsar sobre el botón de eliminar usuario este se elimina correctamente de la base de datos de forma permanente.

### H10-(ISSUE#55): Crear partida [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/55]
Como jugador, quiero que el sistema me permita crear una partida para poder jugar.

![H10](./images/H10.jpg)

### H10+E1: Crear partida correctamente
Como jugador, al pulsar sobre el botón de crear partida, aparece un formulario en el que puedo introducir el nombre de la partida y se me redirige al lobby del juego donde se me mostrará como lider de la partida y podré realizar diferentes acciones como comenzar la partida, abandonarla y eliminarla.

### H11-(ISSUE#50): Generar código [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/50]
Como jugador, quiero que el sistema me permita generar un código para que otros usuarios puedan unirse a mi partida.

![H11](./images/H11.jpg)

#### H11+E1: Generar código correctamente
Como jugador, cuando le de al boton de crear partida quiero que me aparezca un código en pantalla que pueda pasarle a la persona con la que quiero jugar.

### H12-(ISSUE#51): Acceder a la partida [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/51]
Como jugador, quiero que el sistema me permita acceder a una partida a partir del código generado para esa partida.

![H12](./images/H12.jpg)

#### H12+E1: Acceder a la partida correctamente
Como jugador, quiero que al poner el código de la partida que quiera jugar me añada a la partida que va a comenzar.

### H13-(ISSUE#56): Visualizar partidas creadas [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/56]
Como administrador quiero que el sistema me permita visualizar todas las partidas creadas por los jugadores.

![H13](./images/H13.jpg)

### H13+E1: Visualizar partidas creadas correctamente
Como administrador, al pulsar sobre el botón de partidas creadas se me redirige a una pantalla en la que se me muestran todas las partidas que se han creado con los jugadores y la fecha de creación.

### H14-(ISSUE#57): Visualizar jugadores registrados [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/57]
Como administrador quiero que el sistema me permita visualizar todos los jugadores que se han registrado en el juego.

### H15-(ISSUE#58): Dibujar casilla [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/58]
Como jugador quiero que el sistema me permita dibujar en las casillas para así completar el mapa ganar y puntos.

### H16-(ISSUE#59): Dibujar primera casilla del primer turno[https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/59]
Como jugador quiero que el sistema me permita dibujar en cualquier casilla si voy a dibujar la primera casilla del primer turno.

### H17-(ISSUE#ID): Dibujar primera casilla del resto de turnos [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema solo me permita dibujar en casillas adyacentes a las colocadas previamente si voy a dibujar la primera casilla del resto de turnos.

### H20-(ISSUE#ID): Dibujar resto de casillas [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema solo me permita dibujar en casillas adyacentes a las colocadas previamente en ese mismo turno.

### H21-(ISSUE#ID): Dibujar primera casilla incorrecta [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema no me permita dibujar en una casilla que no sea adyacente a otra colocada en otro turno si se trata de la primera casilla del turno. 

### H22-(ISSUE#ID): Dibujar resto casillas incorrectas [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema no me permita dibujar en casillas que no son adyacentes a las colocadas previamente en el mismo turno.

### H23-(ISSUE#ID): Dibujar número de casillas incorrecto [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema no me permita dibujar más casillas de las indicadas por el dado que he seleccionado.















| 

|-----|
|Mockups (prototipos en formato imagen de baja fidelidad) de la interfaz de usuario del sistema|
|Decripción de las interacciones concretas a realizar con la interfaz de usuario del sistema para lleva a cabo la historia. |



## Diagrama conceptual del sistema

En este diagrama se anotará los datos a gestionar por la aplicación con restricciones simples.

```mermaid
classDiagram
    class Juego {
        + IdJuego: int {unique, obligatorio}
        + Estado: String {obligatorio}
    }

    class Jugador {
        + IdJugador: int {unique, obligatorio}
        + Nombre: String {obligatorio}
    }

    class Poder {
        + Tipo: String {obligatorio}
        + Efecto: String
    }

    class Tablero {
        + celdas: int {min=1}
    }
```
A continuación se deja un diagrama UML de clases que deja ilustrado de forma más clara las relaciones y atributos de cada clase.
![Diagrama UML de clases](docs/deliverables/DiagramaDeClase.jpg)

## Reglas de Negocio

### R1 – Inicio de Sesión
Para comenzar a jugar una partida el jugador o jugadores deben iniciar sesión en el sistema.

### R2 - Número de jugadores
El número de jugadores debe ser entre 1 a 4.

### R3 - Número de dados
El número de dados utilizados será el número de jugadores + 1.

### R4 - Establecer dibujo
Antes de comenzar la partida cada jugador debe establecer con qué dibujo va a representar a cada uno de los tipos de territorio.

### R5 - Usos para cada tipo de territorio
De acuerdo al número de jugadores, cada uno dispone de una cantidad limitada de usos para cada tipo de territorio (3/2/1 para 2/3/4 jugadores).

### R3 - Criterios repetidos
Si en la elección de criterios de una sección, sale un resultado de dado repetido, se tirará el dado otra vez para elegir un criterio diferente.

### R4 – Criterio 1 Sección A
El criterio 1 de la sección A otorgará 2 PV por cada castillo rodeada por seis territorios cualesquiera.

### R5 – Criterio 2 Sección A
El criterio 2 de la sección A otorgará 3 PV por cada pradera que conecte con una montaña y un río y 1 PV extra si también conecta con un bosque.

### R6 – Criterio 3 Sección A
El criterio 3 de la sección A otorgará 2 PV por cada bosque que haya en el grupo más pequeño de bosques, siempre que haya al menos dos grupos.

### R7 – Criterio 4 Sección A
El criterio 4 de la sección A otorgará 2 PV por cada línea donde aparezcan pradera y río entendiendo como líneas las filas horizontales y las diagonales.

### R8 – Criterio 5 Sección A
El criterio 5 de la sección A otorgará 5 PV por cada grupo pueblos considerándose un solo pueblo también un grupo.

### R9 – Criterio 6 Sección A
El criterio 6 de la sección A otorgará 1 PV por cada montaña en los bordes del mapa.

### R10 – Criterio 1 Sección B
El criterio 1 de la sección B otorgará 1 PV por cada montaña contenida en el grupo más grande de montañas, siempre que haya al menos dos grupos de montañas.

### R11 – Criterio 2 Sección B
El criterio 2 de la sección B otorgará 1 PV por cada pradera que conecte al menos con un pueblo y 3 PV extra si también conecta con dos castillos, entendiéndose conectar como estar en celdas colindantes.

### R12 – Criterio 3 Sección B
El criterio 3 de la sección B otorgará 10 PV por conectar dos caras opuestas del mapa mediante bosques.

### R13 – Criterio 4 Sección B
El criterio 4 de la sección B otorgará 12 PV por cada castillo que conecte con un territorio de cada tipo.

### R14 – Criterio 5 Sección B
El criterio 5 de la sección B otorgará 2 PV por cada río que conecte con al menos dos bosques.

### R15 – Criterio 6 Sección B
El criterio 6 de la sección B otorgará 8 PV por cada pueblo que conecte con un río, un bosque y una montaña, y no conecte con ningún otro pueblo. 

### R16 – Elección del primer jugador activo
El jugador que saque un resultado más alto de la tirada de un dado, comenzará a jugar. Si dos o más jugadores sacan el mismo resultado máximo, volverán a tirar un dado cada uno hasta desempatar.

### R17 - Elección del territorio a dibujar
Una vez lanzados los dados por el jugador activo, este debe escoger un tipo de territorio el cuál será común a todos los jugadores y en dicho turno solo se podrá dibujar este tipo de territorio.

### R18 - Selección de dado 
Una vez lanzados los dados por el jugador activo, este debe elegir uno de ellos y quedarse con él durante toda la ronda. El número de dicho dado será el número de casillas que puede dibujar el jugador activo. Tras esto, los jugadores pasivos deben elegir uno de los dados restantes (quitando el dado elegido por el jugador activo) y dibujar el número de casillas correspondientes al dado elegido. Los jugadores pasivos pueden elegir dados distintos y no deben quedarse con ellos.

### R19 - Número de dados restantes y fin de ronda
Como en cada turno el jugador activo se queda con uno de los dados de la tirada, el número de dados lanzados se va reduciendo en uno en cada turno. 

### R20 - Rotación del jugador activo
Al finalizar cada turno, el siguiente jugador activo será el siguiente jugador en sentido horario de los que aparezcan en la interfaz de la partida.

### R21 - Fin de ronda
La ronda terminará cuando un jugador termina su turno y solo queda un dado en juego. En este momento se acaba la ronda y se empieza una nueva con todos los dados de nuevo.

### R22 - Número de usos de territorios
Al elegir un tipo de territorio (cuando le toca decidir en su turno), el jugador activo debe gastar un uso en su casilla de territorio. Si un jugador no dispone de usos para un tipo de territorio ya no puede elegirlo cuando sea jugador activo.

### R23 - Colocación de territorios
El primer territorio de cada turno debe dibujarse conectando con al menos un territorio dibujado previamente (excepto en el primer turno ya que el mapa está en blanco), el resto deben dibujarse agrupados (esto significa que deben conectar siempre con al menos uno dibujado ese mismo turno). Un jugador siempre está obligado a dibujar la cantidad de territorios completa, no es posible dividirlos en grupos ni dibujar menos.

### R24 - Momento de uso del poder "+/- 1"
El poder "+/- 1" solo se podrá usar justo después de elegir el número de un dado tirado, en cualquier turno. Se pueden usar todos los poderes "+/- 1" a disposición del jugador.

### R25 - Momento de uso del poder "?"
El poder “?” se usa obligatoriamente al final del turno en el que el jugador dibuja un territorio en el casillero indicado.

### R26 - Fin del juego 
El juego finaliza cuando uno o más jugadores no pueden dibujar la cantidad de territorios requerida. En ese caso el jugador no dibuja nada y al final de ese turno el juego termina (la ronda no se juega por completo), los jugadores que si puedan dibujar lo hacen.

### R27 - Elección del ganador
Se contabiliza los puntos otorgados por cada criterio de puntuación y el que sume más puntos será el ganador. En caso de empate se comparte la victoria.

### R28 - Modo "en solitario"
En modo "en solitario", el juego trascurre de la misma forma que de 2 jugadores. La única diferencia es que el jugador siempre es el jugador activo en todos los turnos.