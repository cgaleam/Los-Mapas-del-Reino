# Documento de diseño del sistema

## Introducción

Los Mapas Del Reino es un juego de mesa de 2 a 4 jugadores, en el que se juegan con n+1 dados siendo n el número de jugadores. El objetivo de este juego es conseguir el máximo número de puntos a raíz de las combinaciones hechas en el panel de juego, estas combinaciones se reglan por una serie de criterios que se eligen al principio de la partida con una tirada de 4 dados. Hay una serie de poderes en el tablero de la partida que tendrán todos los jugadores cuando pasen por ellos, estos son: +/- 1 y el ?, el primero de ellos te suma 1 o -1 a tu elección en la tirada que quiera, asi puede abarcar más o menos celdas a gusto del jugador, el poder de ? suma todas las combinaciones que hay en el tablero hasta el momento y las cuenta y anota en su casilla correspondiente. La partida termina cuando uno o más jugadores no puedan dibujar territorios en celdas, aunque utilice los poderes de +/- 1. Esto puede suceder cuando dicho jugador o jugadores tengan celdas disponibles, pero no tantas como el número del dado escogido, o el tablero completo. El turno se desarrolla sin que el jugador en cuestión pueda dibujar nada, y al final de éste, la partida finalizará.  

[Enlace al vídeo de explicación de las reglas del juego / partida jugada por el grupo](https://youtu.be/3vbqDzdNn9U)
## Diagrama(s) UML:

### Diagrama de Dominio/Diseño
En esta sección se incluye un diagrama UML de dominio que describe las clases así como sus relaciones(direccionalidad, cardinalidad) y herencias.

![Diagrama de Dominio/Diseño](images/dp1_uml_dominio.png)

### Diagrama de Capas (incluyendo Controladores, Servicios y Repositorios)
En esta sección se proporciona un diagrama UML de clases que describe el conjunto de controladores, servicios y repositorios implementados.

![Diagrama de Capas](images/DiagramaDeCapas.png)

## Descomposición del mockups del tablero de juego en componentes

En esta sección procesaremos el mockup del tablero de juego (o los mockups si el tablero cambia en las distintas fases del juego). Etiquetaremos las zonas de cada una de las pantallas para identificar componentes a implementar. Para cada mockup se especificará el árbol de jerarquía de componentes, así como, para cada componente el estado que necesita mantener, las llamadas a la API que debe realizar y los parámetros de configuración global que consideramos que necesita usar cada componente concreto. 
Por ejemplo, para la pantalla de visualización de métricas del usuario en un hipotético módulo de juego social:

![Descomposición en componentes de la interfaz de estadísticas](https://github.com/gii-is-DP1/react-petclinic/assets/756431/12b36c37-39ed-422e-b8d9-56c94753cbdc)

  - App – Componente principal de la aplicación
    - $\color{orange}{\textsf{NavBar – Barra de navegación lateral}}$
      - $\color{darkred}{\textsf{[ NavButton ]. Muestra un botón de navegación con un icono asociado.}}$
    - $\color{darkblue}{\textsf{UserNotificationArea – Área de notificaciones e identificación del usuario actual}}$
    - $\color{blue}{\textsf{MetricsBar – En este componente se muestran las métricas principales del juego. Se mostrarán 4 métricas: partidas jugadas, puntos logrados, tiempo total, y cartas jugadas.}}$
      - $\color{darkgreen}{\textsf{[ MetricWell ] – Proporciona el valor y el incremento semanal de una métrica concreta. }}$
    - $\color{purple}{\textsf{GamesEvolutionChart – Muestra la tendencia de evolución en ellos últimos 4 meses en cuanto a partida jugadas, ganadas, perdidas y abandonadas.}}$
    - $\color{yellow}{\textsf{PopularCardsChart – Muestra la proporción de las N (parámetro de configuración) cartas más jugadas en el juego por el jugador.}}$
    - $\color{red}{\textsf{FrequentCoPlayersTable – Muestra los jugadores  con los que más se  ha jugado (de M en M donde M es un parámetro definido por la configuración del componente). Concretamente, se mostrarán la el nombre, la fecha de la última partida, la localización del jugador el porcentaje de partidas jugadas por ambos en las que el usuario ha ganado y si el jugador es amigo o no del usuario.}}$

## Documentación de las APIs
Se considerará parte del documento de diseño del sistema la documentación generada para las APIs, que debe incluir como mínimo, una descripción general de las distintas APIs/tags  proporcionadas. Una descripción de los distintos endpoints y operaciones soportadas. Y la especificación de las políticas de seguridad especificadas para cada endpoint y operación. Por ejemplo: “la operación POST sobre el endpoint /api/v1/game, debe realizarse por parte de un usuario autenticado como Player”.

Si lo desea puede aplicar la aproximación descrita en https://vmaks.github.io/2020/02/09/how-to-export-swagger-specification-as-html-or-word-document/ para generar una versión en formato Word de la especificación de la API generada por OpenAPI, colgarla en el propio repositorio y enlazarla en esta sección del documento.  En caso contrario debe asegurarse de que la interfaz de la documentación open-api de su aplicación está accesible, funciona correctamente, y está especificada conforme a las directrices descritas arriba.

## Patrones de diseño y arquitectónicos aplicados
En esta sección de especificar el conjunto de patrones de diseño y arquitectónicos aplicados durante el proyecto. Para especificar la aplicación de cada patrón puede usar la siguiente plantilla:

### Patrón: Single Page Application
*Tipo*: Diseño 

*Contexto de Aplicación*
Nuestra aplicación tiene el formato de una SPA, lo cuál significa solo tiene una única páginam HTML que se actualiza dinámicamente cada vez que el usuario interactúa con ella. Esta página se carga en el navegador una sola vez ahorrándonos un gran número de recargas, disminuyendo así la carga devolviendo JSON y no HTML.

*Clases o paquetes creados*
Clases asociadas a las entidades Match, Player y Board.

*Ventajas alcanzadas al aplicar el patrón*
Se reducen el número de recargas de la aplicación así como la carga útil enviándose JSON y no HTML. La interfaz se actualiza dinámicamente sin tener que cargar una página entera. Se mejora así la eficiencia y el rendimiento.

### Patrón: MVC
*Tipo*: Arquitectónico 

*Contexto de Aplicación*
Durante nuestro proyecto hemos aplicado el patrón de diseño MVC en el backend, para implementar todas las entidades y sus funcionalidades de obtención y manipulación de datos. Para ello, se han creado paquetes con cada una de ellas con las clases correspondientes. Este patrón separa los datos de la aplicación, la interfaz de usuario y la lógica de negocio en los siguientes 3 componentes:
Modelo: Es la representación de la información ,incluye los datos y la lógica
para operar con ellos. Dentro del modelo se incluyen las entidades, repositorios y servicios.
Controlador: Responde a eventos de la interfaz de usuario e invoca cambios en el modelo.
Vista: Es la presentación del modelo y representa la información proporcionada por el controlador.

*Clases o paquetes creados*
En cuanto a los modelos y controladores, se han realizado una clase Repository, Service y Controller por cada una de las entidades siguientes:
Board, Match, Player.
Además, las vistas se encuentran en /frontend/src en cada una de las carpetas respectivas a cada entidad.

*Ventajas alcanzadas al aplicar el patrón*
Debido a que la implementación del backend se ha realizado con Spring Boot y basándonos en el proyecto de ejemplo y los conociminetos obtenidos de los apuntes de teoría, creemos que es necesario utilizar dicho patrón. Además se ha utilizado JavaScript para hacer las vistas, lo cuál cuadra con el uso del patrón.

### Patrón: Decomposition of UI into components and modules
*Tipo*: Diseño 

*Contexto de Aplicación*
Se ha dividido la UI en componentes y módulos para lograr encapsulación y un bajo acoplamiento. Con esto se consiguen piezas reutilizables de código encapsuladas que solo se relacionan mediante export/import.

*Clases o paquetes creados*
Se ha dividido el frontend en App, AppNavBar, home, match, playerMatches, lobby. Se ha dividido el frontend encapsulando cada funcionalidad y sección.

*Ventajas alcanzadas al aplicar el patrón*
Con este modelo, se logra un bajo acomplamiento y se evita el acceso a información por parte de módulos que no deben y colisiones de nombre mediante import/export.

### Patrón: Dependency Injection
*Tipo*: Diseño 

*Contexto de Aplicación*
Se utiliza el patrón de Inyección de Dependencias para gestionar las dependencias entre componentes de manera flexible y sencilla. 

*Clases o paquetes creados*
Las clases mencionadas en el patrón MVC, los repositorios se inyectan en los servicios y los servicios en los controladores.

*Ventajas alcanzadas al aplicar el patrón*
Con este modelo, se logra un bajo acomplamiento y un mejor control de dependencias al asegurarnos de que solo se crea un instancia de las clases y que las clases que lo necesiten puedan acceder a ellas.

### Patrón: Domain Model
*Tipo*: Diseño 

*Contexto de Aplicación*
Este patrón nos ha ayudado a que el juego esté sostenido por objetos cuya interacción depende de la comunicación entre ellos. Es el patrón utilizado el 99% de las veces y ayuda a implementar la lógica de negocio compleja.

*Clases o paquetes creados*
Las clases Match, Board y Player, las cuales son entidades.

*Ventajas alcanzadas al aplicar el patrón*
Permite implementar lógica de negocio compleja, es compatible con la mayoría de los frameworks y mantiene la consistencia y coherencia de los objetos.

### Patrón: Service Layer
*Tipo*: Diseño 

*Contexto de Aplicación*
Define la frontera de la aplicación con una capa de servicios que establece un conjunto de operaciones disponibles y coordina la respuesta de la aplicación en cada operación. La capa de presentación interactúa con la de dominio a través de la capa de servicio.

*Clases o paquetes creados*
Las clases MatchService, BoardService y PlayerService.

*Ventajas alcanzadas al aplicar el patrón*
Aísla la lógica de negocio en un nivel independiente, evitando que esta se mezcle con la lógica de presentación o acceso a datos. Además divide la lógica de negocio separando responsabilidades y facilita la gestión de transacciones.

### Patrón: (Meta) Data Mapper
*Tipo*: Diseño 

*Contexto de Aplicación*
Aunque no se definen clases de mapeo específicas, se realiza un mapeo entre las entidades y la base de datos. El patrón nos permite realizar una transferencia bidireccional de datos entre la BD y el objeto de forma automática.

*Clases o paquetes creados*
Las clases Match, Board y Player, en concreto mediante las anotaciones realizadas en cada una de ellas.

*Ventajas alcanzadas al aplicar el patrón*
Permite la transferencia de datos entre la BD y los objetos mientras los mantiene independientes entre sí. 

### Patrón: Identify Field
*Tipo*: Diseño 

*Contexto de Aplicación*
El patrón se utiliza para identificar de manera correcta y rápida a las entidades del modelo.

*Clases o paquetes creados*
Las clases Match, Board y Player, en concreto mediante las anotaciones acerca del id y la identificacion.

*Ventajas alcanzadas al aplicar el patrón*
El patrón permite una rápida identificación de las entidades y asegura la unicidad de estas. El patrón genera claves primarias y gestiona el identificador de manera automática.

### Patrón: Repository pattern
*Tipo*: Diseño 

*Contexto de Aplicación*
Para acceder a los datos de la BD, hemos implementado repositorios para cada entidad.

*Clases o paquetes creados*
Las clases MatchRepository, BoardRepository y PlayerRepository.

*Ventajas alcanzadas al aplicar el patrón*
El patrón simplifica la lógica de acceso a la base de datos dando la impresión de que se accede a un colección objetos en memoria en lugar de a una base de datos.

### Patrón: Data Transfer Objects(DTO)
*Tipo*: Diseño 

*Contexto de Aplicación*
Ante la necesidad de transferir algunos atributos específicos de la clase Board, implementamos una clase BoardDTO para ello.

*Clases o paquetes creados*
La clase BoardDTO.

*Ventajas alcanzadas al aplicar el patrón*
Reduce el número de llamadas, aumenta la encapsulación y reduce el acoplamiento.

### Patrón: Pagination
*Tipo*: Diseño 

*Contexto de Aplicación*
Se ha utilizado paginación para mostrar conjuntos extensos de datos como el listado de usuarios.

*Clases o paquetes creados*
No se han creado clases sino que se han añadido métodos y se ha modificado la clase /frontend/src/admin/users/UserAdminList

*Ventajas alcanzadas al aplicar el patrón*
Mejora la experiencia y simplifica la visualización de datos extensos mostrando porciones de estos datos. Además mejora la eficiencia y reduce los tiempos al mostrar una parte de los datos evitando tener que mostrarlos todos

## Decisiones de diseño
_En esta sección describiremos las decisiones de diseño que se han tomado a lo largo del desarrollo de la aplicación que vayan más allá de la mera aplicación de patrones de diseño o arquitectónicos._

### Decisión 1
#### Descripción del problema:*
Como grupo encontramos problemas a la hora de diseñar el tablero ya que es un tablero complejo con celdas hexagonales. El tablero debe tener en cuenta la posición de las celdas así como si está o no rellena y en caso afirmativo, el tipo de territorio.

#### Alternativas de solución evaluadas:

*Alternativa 1.a*: Diseñar el tablero como un grafo en el que las celdas son nodos.

*Ventajas:*
• La relación de proximidad entre las celdas sería más sencillo de describir.
*Inconvenientes:*
•	Difícil implementación.
•	Difícil manejo del grafo por su extensión.

*Alternativa 1.b*: Diseñar el tablero asignando a las casillas coordenadas X, Y, Z.

*Ventajas:*
•	Facilidad para dirigirse a una casilla específica a la hora de asignarle un territorio.
*Inconvenientes:*
•	Difícil depuración de errores debido a que un error en las coordenadas de una casilla influiría en las demás.

#### Justificación de la solución adoptada
Debido a la complejidad de diseñar el tablero como un grafo y tras la recomendación de la profesora, decidimos diseñar el tablero mediante celdas con coordenadas.  

### Decisión 2
#### Descripción del problema:*
Como grupo teníamos distintas opiniones acerca de cómo crear una partida y unirse a ella.

#### Alternativas de solución evaluadas:

*Alternativa 2.a*: El creador se une directamente a la partida que ha creado y espera a que los demás jugadores se unan a ella.

*Ventajas:*
• Más facilidad a la hora de programar.
*Inconvenientes:*
•	El creador no sabe cuando se han unido los demás jugadores y por tanto cuando iniciar la partida.
• No es el estilo convencional de los juegos de mesa actuales.

*Alternativa 2.b*: El creador de la partida crea una lobby, espera al resto de jugadores y una vez unidos los jugadores comienza la partida.

*Ventajas:*
•	Facilidad del creador para organizar la partida.
*Inconvenientes:*
•	Mayor dificultad a la hora de desarrollar el código.

#### Justificación de la solución adoptada
Debido a las restricciones para jugar una partida, optamos por una mejor organización para iniciar la partida correctamente usando una lobby.

### Decisión 3
#### Descripción del problema:*
Como grupo teníamos distintas opiniones acerca de los atributos de Player y User y la relación entre ellas.

#### Alternativas de solución evaluadas:

*Alternativa 3.a*: Player hereda todos los atributos de User y la clase no tendría ningún atributo propio.

*Ventajas:*
• Simplicidad en la estructura del código.
• Facilidad en la integración con el resto de clases.
*Inconvenientes:*
•	Se cuestiona la necesidad de una clase Player en el código.
• Si se implementase en un futuro una nueva funcionalidad, sería más complicado refactorizar el código.

*Alternativa 3.b*: Player tiene un atributo User y un atributo propio "email".

*Ventajas:*
•	La clase Player coge importancia y se diferencia de User.
•	La clase User queda más elemental teniendo los atributos lógicos y necesarios para un usuario.
*Inconvenientes:*
•	Mayor complejidad de implementación del sistema.
• La integración con el resto de clases tiene una complejidad mayor.

### Decisión 4
#### Descripción del problema:*
Como grupo teníamos distintas opiniones acerca de donde situar las instrucciones del juego para que los jugadores que no sepan cómo se juega puedan aprender y consultar la información necesaria sobre el juego.

#### Alternativas de solución evaluadas:

*Alternativa 4.a*: Instrucciones a la izquierda del tablero.

*Ventajas:*
• Mayor facilidad para encontrarlas.
• Visualmente más accesibles y siempre disponibles.
*Inconvenientes:*
• Para jugadores ya experimentados, un obstáculo visual en el juego.
• Estéticamente, el tablero sería menos atractivo con un folio explicativo de las instrucciones.

*Alternativa 4.b*: Una ruta en el AppNavbar.

*Ventajas:*
• Se puede acceder a las instrucciones cuando se desee y es fácil de encontrar.
• No estorba a nivel visual en la partida.
*Inconvenientes:*
• El usuario podría distraerse de la partida.

#### Justificación de la solución adoptada
Finalmente, el grupo escogió situar las instrucciones en la barra de navegación, ya que pareció ser la mejor opción. A nivel organizativo, resulta más conveniente que añadir elementos que obstaculicen el diseño del tablero.

#### Justificación de la solución adoptada
Pese a la dificultad de implementación de la clase Player, nos hemos decantado por darle atributos propios a Player para que la implementación de posibles nuevos atributos sea más sencilla.

### Decisión 5
#### Descripción del problema:*
Como grupo teníamos dudas en cuanto al número de jugadores que deben estar en el lobby para empezar la partida y si deberíamos especificar el número de jugadores máximos al crear la partida.

#### Alternativas de solución evaluadas:

*Alternativa 5.a*: Especificar el número de jugadores que participarán en la partida y una vez que haya ese número de jugadores en el lobby, poder empezar la partida.

*Ventajas:*
• Evitar que se empiece la partida accidentalmente cuando faltan jugadores.
• Sencillez de implementación.
*Inconvenientes:*
• Si no está el número de jugadores especificados, no se puede empezar la partida. Si hay un jugador que finalmente no puede jugar, hay que crear otra partida.
• Si se especifica un número de jugadores y un nuevo jugador también quiere jugar, hay que crear otra partida.

*Alternativa 5.b*: No especificar el número de jugadores de la partida sino que estos se van uniendo (hasta un máximo de 4 jugadores y no menos de 2), pudiendo el creador empezar la partida cuando quiera.

*Ventajas:*
• Puede variar el número de jugadores tras crear la partida y no es necesario crear otra si el número cambia.
• Mayor libertad a la hora de empezar la partida.
*Inconvenientes:*
• Implementación más compleja.

#### Justificación de la solución adoptada
Finalmente, el grupo escogió la alternativa b ya que creemos que es más lógico y cómodo poder empezar la partida cuando quiera el creador y que pueda variar el número de jugadores de la partida una vez ha sido creada.

#### Justificación de la solución adoptada
Pese a la dificultad de implementación de la clase Player, nos hemos decantado por darle atributos propios a Player para que la implementación de posibles nuevos atributos sea más sencilla.


## Refactorizaciones aplicadas

### Refactorización 1: 
En esta refactorización añadimos más funcionalidad al botón "Crear Partida" para ayudar a tener una mejor gestión de los jugadores, utilizando una lobby donde se encuentra el código generado, identifica la partida y permite que los jugadores se unan, ofreciendo un listado de estos.
#### Estado inicial del código

```JavaScript

    const navigate = useNavigate();
    const handleCrearPartida = () => {
        navigate('/tablero'); 
    };

```

#### Estado del código refactorizado

```JavaScript

    const navigate = useNavigate();
    const handleCrearPartida = () => {
        navigate('/lobby'); 
    };

```
```JavaScript
export default function Lobby() {
    const [jugadores, setJugadores] = useState([]);
    const [lobbyCode, setLobbyCode] = useState('');
    const [dots, setDots] = useState(''); // Estado para los puntos suspensivos
    const navigate = useNavigate();

    useEffect(() => {   
       //falta añadir logica de la peticion al backend
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        setLobbyCode(code);
    }, []);
 
    useEffect(() => {   //movimiento de los puntos suspensivos
        const interval = setInterval(() => {
            setDots(prevDots => (prevDots.length < 3 ? prevDots + '.' : ''));
        }, 500); // Actualiza los puntos suspensivos cada 500ms

        return () => clearInterval(interval); // Limpia el intervalo cuando el componente se desmonta
    }, []);


    const handleIniciarPartida = () => {
        navigate('/tablero', { state: { lobbyCode } }); 
    };

    return (
        <div className="lobby-container">
            <h1>Lobby de Espera</h1>
            <h3>Esperando a que los jugadores se unan{dots}</h3>
            <p>Código de la lobby: <strong>{lobbyCode}</strong></p>

            <ul>
                {jugadores.map((jugador, index) => (
                    <li key={index}>{jugador}</li>
                ))}
            </ul>

            <button 
                onClick={handleIniciarPartida}
                className="btn-iniciar"
                disabled={jugadores.length < 0} //Cambiar a 2
            >
                Iniciar Partida
            </button>
        </div>
    );
}

```

#### Problema que nos hizo realizar la refactorización
 Era complicado gestionar los jugadores ya con la partida iniciada, además de que podrían unirse directamente a una partida empezada. También era inviable que se pueda empezar una partida con tan solo el creador cuando el juego es de 2-4 jugadores.

#### Ventajas que presenta la nueva versión del código respecto de la versión original
 La lobby permite que los jugadores se agrupen y visualicen quiénes están listos antes de comenzar, mejorando la coordinación y
 permitiendo que no se pueda empezar la partida hasta que estén el número de jugadores requerido.


### Refactorización 2: 
Cambios en el diagrama de clases, mejorando las clases "Usuario", "Admin" y "Player" mediante redistribucón de atributos y relaciones. Y simplificación de clases como turno y ronda.

#### Problema que nos hizo realizar la refactorización
 Teniamos dificultad en algunos momentos del desarrollo del proyecto a la hora de establecer algunas funcionalidades y relaciones entre clases que realmente no eran necesarias o complicaban más de lo necesario el desarrollo, encontrando soluciones mejores.

#### Ventajas que presenta la nueva versión del código respecto de la versión original
 El diagrama nos ayuda a entender mejor como realizar ahora el proyecto y optimiza nuestro enfoque.


 ### Refactorización 3:
 La barra de navegación se ha mejorado para ahora poder ver tu perfil mediante una función en esta. Ahora pinchando en el nombre de usuario puedes ver más datos no simplemente el nombre de usuario. Además se han implementado nuevos apartados para el administrador, los apartados "Users" y "Developers".

#### Estado inicial del código

```JavaScript

   function AppNavbar() {
    const [roles, setRoles] = useState([]);
    const [username, setUsername] = useState("");
    const jwt = tokenService.getLocalAccessToken();
    const [collapsed, setCollapsed] = useState(true);

    const toggleNavbar = () => setCollapsed(!collapsed);

    useEffect(() => {
        if (jwt) {
            setRoles(jwt_decode(jwt).authorities);
            setUsername(jwt_decode(jwt).sub);
        }
    }, [jwt])

    let adminLinks = <></>;
    let ownerLinks = <></>;
    let userLinks = <></>;
    let userLogout = <></>;
    let publicLinks = <></>;

    roles.forEach((role) => {
        if (role === "ADMIN") {
            adminLinks = (
                <>                    
                    <NavItem>
                        <NavLink style={{ color: "white" }} tag={Link} to="/users">Users</NavLink>
                    </NavItem>
                </>
            )
        }        
    })

    if (!jwt) {
        publicLinks = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">Docs</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Pricing Plans</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="register" tag={Link} to="/register">Register</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="login" tag={Link} to="/login">Login</NavLink>
                </NavItem>
            </>
        )
    } else {
        userLinks = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} tag={Link} to="/dashboard">Dashboard</NavLink>
                </NavItem>
            </>
        )
        userLogout = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">Docs</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Pricing Plans</NavLink>
                </NavItem>
                <NavbarText style={{ color: "white" }} className="justify-content-end">{username}</NavbarText>
                <NavItem className="d-flex">
                    <NavLink style={{ color: "white" }} id="logout" tag={Link} to="/logout">Logout</NavLink>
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
                        {userLinks}
                        {adminLinks}
                        {ownerLinks}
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
``` 

#### Estado del código refactorizado

```JavaScript
function AppNavbar() {
    const [roles, setRoles] = useState([]);
    const [username, setUsername] = useState("");
    const jwt = tokenService.getLocalAccessToken();
    const [collapsed, setCollapsed] = useState(true);

    const toggleNavbar = () => setCollapsed(!collapsed);

    useEffect(() => {
        if (jwt) {
            setRoles(jwt_decode(jwt).authorities);
            setUsername(jwt_decode(jwt).sub);
        }
    }, [jwt])

    let adminLinks = <></>;
    let ownerLinks = <></>;
    let userLinks = <></>;
    let userLogout = <></>;
    let publicLinks = <></>;

    roles.forEach((role) => {
        if (role === "ADMIN") {
            adminLinks = (
                <>                    
                    <NavItem>
                        <NavLink style={{ color: "white" }} tag={Link} to="/users">Users</NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink style={{ color: "white" }} tag={Link} to="/developers">Developers</NavLink>
                    </NavItem> 
                </>
            )
        }  
        if (role === "PLAYER") { 
            ownerLinks = ( 
            <> 
            </> 
            ) 
        }      
    })

    if (!jwt) {
        publicLinks = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">Docs</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Pricing Plans</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="register" tag={Link} to="/register">Register</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="login" tag={Link} to="/login">Login</NavLink>
                </NavItem>
            </>
        )
    } else {
        userLinks = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} tag={Link} to="/dashboard">Dashboard</NavLink>
                </NavItem>
            </>
        )
        userLogout = (
            <>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">Docs</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Pricing Plans</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink style={{ color: "white" }} tag={Link} to="/profileList">{username}</NavLink>
                </NavItem>
                <NavItem className="d-flex">
                    <NavLink style={{ color: "white" }} id="logout" tag={Link} to="/logout">Logout</NavLink>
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
                        {userLinks}
                        {adminLinks}
                        {ownerLinks}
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

```

#### Problema que nos hizo realizar la refactorización
Al estar logado como usuario tan solo podias ver tu nombre de usuario ya que tus datos solo los registras una vez o sino debes modificar tu perfil.
Por otro lado la gestión de usuarios y tareas para el desarrollador no estaban al fácil acceso para el administrador-


 #### Ventajas que presenta la nueva versión del código respecto de la versión original
 Mayor control y visibilidad para el usuario que ya no es necesario que vaya a modificar su perfil para consultar sus datos.

 Con los nuevos apartados de Users y Developers, el administrador puede gestionar mejor la plataforma y tener a mano herramientas de administración y desarrollo, optimizando la gestión del sistema.

 ### Refactorización 4:
Se ha modificado la clase Player añadiendo el email que se encontraban en la clase User. De esta forma un Player tiene asociado un email, nombre y apellido (ya que extiende a Person) mientras que un usuario tiene asociado un nombre de usuario y una contraseña.

#### Estado inicial del código
```JavaScript
@Entity
@Getter
@Setter
@Table(name = "players")
public class Player extends Person {

    @OneToOne(cascade= {CascadeType.DETACH,CascadeType.REFRESH, CascadeType.PERSIST})
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;
}


@Getter
@Setter
@Entity
@Table(name = "appusers")
public class User extends BaseEntity {

	@Email
	String email;
	@Column(unique = true)
	String username;

	String firstName;
	String lastName;
	String password;

	@NotNull
	@ManyToOne(optional = false)
	@JoinColumn(name = "authority")
	Authorities authority;

	public Boolean hasAuthority(String auth) {
		return authority.getAuthority().equals(auth);
	}

	public Boolean hasAnyAuthority(String... authorities) {
		Boolean cond = false;
		for (String auth : authorities) {
			if (auth.equals(authority.getAuthority()))
				cond = true;
		}
		return cond;
	}

}
``` 

#### Estado del código refactorizado

```JavaScript
@Entity
@Getter
@Setter
@Table(name = "players")
public class Player extends Person {

    @Email
    String email;
    @OneToOne(cascade= {CascadeType.DETACH,CascadeType.REFRESH, CascadeType.PERSIST})
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;
}

@Getter
@Setter
@Entity
@Table(name = "appusers")
public class User extends BaseEntity {

	@Column(unique = true)
	String username;

	String password;

	@NotNull
	@ManyToOne(optional = false)
	@JoinColumn(name = "authority")
	Authorities authority;

	public Boolean hasAuthority(String auth) {
		return authority.getAuthority().equals(auth);
	}

	public Boolean hasAnyAuthority(String... authorities) {
		Boolean cond = false;
		for (String auth : authorities) {
			if (auth.equals(authority.getAuthority()))
				cond = true;
		}
		return cond;
	}

}
```

#### Problema que nos hizo realizar la refactorización
La clase User tenía atributos innecesarios como email, nombre o apellido mientras que la clase Player únicamente tenía la propiedad user. 
Además encontramos problemas y dificultades para referenciar los atributos en user.

 #### Ventajas que presenta la nueva versión del código respecto de la versión original
 Ahora que Player contiene los atributos email, nombre y apellido  (extendidos de Person) es más sencillo referenciarlos y creemos que es más lógico que Player contenga estos atributos y no User. Por otro lado, la clase User ha quedado simplificada con lo esencial que debe tener un usuario (nombre de usuario y contraseña) aumentando así la cohesión de las clases. 

### Refactorización 5: 
En esta refactorización, hemos modificado la forma de acceder a una partida desde la página principal. Anteriormente, se utilizaba un código generado que se almacenaba de forma local para acceder al lobby de la partida. Ahora hemos integrado el backend con el frontend, lo que permite que las partidas sean visibles para otros usuarios en diferentes dispositivos. De esta manera, eliminamos la dependencia del almacenamiento local. En lugar de acceder mediante un código, ahora los usuarios pueden seleccionar una partida de una lista disponible, siempre que se cumplan ciertas condiciones: que la partida no esté llena, que el usuario no esté ya en la misma, entre otras.

#### Estado inicial del código
En el código, solo se incluyen las funciones que han sido modificadas, añadidas o eliminadas.

```JavaScript en el Home
    const generateLobbyId = () => {
        return Math.random().toString(36).substr(2, 6).toUpperCase();
    };
    // Crear lobby simulando un backend con localStorage
    const crearLobby = () => {
        if (!user.username) {
            alert('Por favor, ingresa tu nombre de usuario.');
            return;
        }
        const newLobbyId = generateLobbyId();
        const lobbies = JSON.parse(localStorage.getItem('lobbies')) || {};
        lobbies[newLobbyId] = { players: [user.username] };
        localStorage.setItem('lobbies', JSON.stringify(lobbies));
        navigate(`/lobbies/${newLobbyId}`);
    };
    const handleUnirmePartida = () => {
        if (!user.username) {
            alert('Por favor, ingresa tu nombre de usuario.');
            return;
        }
        navigate('/joinLobby');
    };
    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Bienvenido a</h1>
                <img src={logo} alt="Logo del juego" />
                <h3>¡A por la Victoria!</h3>
                <div className="buttons-container">
                    <button onClick={crearLobby} className="btn-crear">
                        Crear Partida
                    </button>
                    <button onClick={handleUnirmePartida} className="btn-unirme">
                        Unirme a Partida
                    </button>
                    </div>

                {isAdmin && (
                    <div className='admin-tools'>
                        <p>Admin tools:</p>
                        <Link to="/matches/started">
                            <button className='start-game-button'>Partidas en curso</button>
                        </Link>
                        <Link to="/matches/finished">
                            <button className='start-game-button'>Partidas terminadas</button>
                        </Link>
                    </div>
                    )
                }
                </div>
        </div>
    );
```

```JavaScript en el Lobby
const { lobbyId } = useParams();
const [players, setPlayers] = useState([]);
const navigate = useNavigate();

useEffect(() => {
        const lobbies = JSON.parse(localStorage.getItem('lobbies')) || {};
        const lobby = lobbies[lobbyId];

        if (lobby) {
            setPlayers(lobby.players);
        } else {
            alert('Lobby no encontrado.');
            navigate('/');
         }
    }, [lobbyId, navigate]);

const leaveLobby = () => {
        const savedLobbies = JSON.parse(localStorage.getItem('lobbies')) || {};
        const lobby = savedLobbies[lobbyId];
        if (lobby) {
            // Eliminar al jugador de la lista
            const updatedPlayers = lobby.players.filter(player => player !== user.username);
            lobby.players = updatedPlayers;
            savedLobbies[lobbyId] = lobby;
            localStorage.setItem('lobbies', JSON.stringify(savedLobbies));
            setPlayers(updatedPlayers);
            navigate('/');
        }
};

const handleStartGame = () => {
        if (players.length < 2) {
            alert('Necesitas al menos 2 jugadores para empezar la partida.');
        } else {
            alert('La partida va a comenzar.');
            navigate(`/tablero/${lobbyId}`);
        }
};

return (
        <div className="lobby-page-container">
            <div className="lobby-div">
                <h1>Lobby Code: {lobbyId}</h1>
                <h3>Jugadores:</h3>
                <ul>
                    {players.length > 0 ? (
                        players.map((player, index) => (
                            <li key={index}>{player}</li>
                        ))
                    ) : (
                        <p>No hay jugadores en el lobby.</p>
                    )}
                </ul>
                <div className="buttons-container">
                    <button className="btn-iniciar" onClick={handleStartGame}>
                        Iniciar Partida
                    </button>
                    <button className="btn-salir" onClick={leaveLobby}>
                        Salir del lobby
                    </button>
                </div>
            </div>
        </div>
);
```

#### Estado del código refactorizado

```JavaScript en el Home
const jwt = tokenService.getLocalAccessToken();
const [isInMatch, setIsInMatch] = useState(false);
const [matchId, setMatchId] = useState(null);

const checkIfInMatch = async () => {
        if (!jwt || !user || !user.id) {
            console.log("No hay token o usuario no autenticado.");
            return;
        }
        const createdMatchesResponse = await fetch(`/api/v1/matches/created`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwt}`,
                "Content-Type": "application/json",
            },
        });
        const createdMatches = await createdMatchesResponse.json();
        const startedMatchesResponse = await fetch(`/api/v1/matches/started`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwt}`,
                "Content-Type": "application/json",
            },
        });
        const startedMatches = await startedMatchesResponse.json();
        const allMatches = [...createdMatches, ...startedMatches];
        const activeMatch = allMatches.find((match) =>
            match.players.some((player) => player.user.id === user.id)
        );
        if (activeMatch) {
            setIsInMatch(true); 
            setMatchId(activeMatch.id); 
            console.log(`Usuario en partida activa con ID: ${activeMatch.id}`);
        } else {
            setIsInMatch(false);
            console.log("Usuario no está en ninguna partida activa.");
        }
    };
    

    const crearLobby = async () => {
        if (!user.username) {
            alert('Por favor, ingresa tu nombre de usuario.');
            return;
        }
        if (!jwt) {
            alert('No estás autenticado. Por favor, inicia sesión.');
            return;
        }
    
            const response = await fetch(`/api/v1/matches`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            
    
            if (!response.ok) {
                throw new Error('Error al crear la partida');
            }
    
            const matchData = await response.json();
            const matchId = matchData.id; 
    
            navigate(`/lobbies/${matchId}`);
        
    };
     const handleUnirmePartida = () => {
        if (!user.username) {
            alert('Por favor, ingresa tu nombre de usuario.');
            return;
        }
               
        navigate('/matchList');
    };
    return (
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Bienvenido a</h1>
                <img src={logo} alt="Logo del juego" />
                <h3>¡A por la Victoria!</h3>
                <div className="buttons-container">
                    {isInMatch ? (
                        <div>
                            <p>Ya estás en una partida</p>
                            <button onClick={() => navigate(`/lobbies/${matchId}`)} className="start-match-button">
                                Ir al Lobby
                            </button>
                        </div>
                    ) : (
                        <>
                            <button onClick={crearLobby} className="btn-crear">
                                Crear Partida
                            </button>
                            <button onClick={handleUnirmePartida} className="btn-unirme">
                                Unirme a Partida
                            </button>
                        </>
                    )}
                </div>

                {isAdmin && (
                    <div className='admin-tools'>
                        <p>Admin tools:</p>
                        <Link to="/matches/started">
                            <button className='start-match-button'>Partidas en curso</button>
                        </Link>
                        <Link to="/matches/finished">
                            <button className='start-match-button'>Partidas terminadas</button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
```

```JavaScript en el Lobby
    const navigation = useNavigate();
    const welcome = `¡Bienvenido a la sala, ${user.username}!`;
    const jwt = tokenService.getLocalAccessToken();
    const matchId = getIdFromUrl(2);
    const [players, setPlayers] = useState([]);
    const [match, setMatch] = useState(null);
    const [playerId, setPlayerId] = useState(null);
    const [creatorId, setCreatorId] = useState(null);
    const [creatorCondition, setCreatorCondition] = useState(false);
    const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedMatch, setSelectedMatch] = useState(null);

    useEffect(() => {
        const interval = setInterval(fetchMatch, 5000);
        fetchMatch();
        return () => clearInterval(interval);
    }, [matchId]);

    useEffect(() => {
        async function fetchPlayer() {
            const playerResponse = await fetch(`/api/v1/players/user/${user.id}`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const playerData = await playerResponse.json();
            if (playerData) {
                setPlayerId(playerData.id);
            }
        }
        fetchPlayer();
    }, []);

    async function fetchMatch() {
        try {
            const matchResponse = await fetch(`/api/v1/matches/${matchId}`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const matchData = await matchResponse.json();
            if (matchData) {
                setMatch(matchData);
                if (Array.isArray(matchData.players)) {
                    setPlayers(matchData.players);
                    if (matchData.players.length === 0) {
                        await deleteMatch(matchId);
                    }
                    if (matchData.state === 'STARTED') {
                        navigation(`/matches/${matchId}`); 
                    }
                } else {
                    setPlayers([]);
                }
                setCreatorId(matchData.creatorId);
            }
        } catch (error) {
            console.error("Error fetching match:", error);
            navigation(`/`, { state: { matchDeleted: true } });
        }
    }

    useEffect(() => {
        if (match && match.creator.id === playerId) {
            setCreatorCondition(true);
        }
    }, [match, playerId]);

    async function startMatch() {
        try {
            const startMatchResponse = await fetch(`/api/v1/matches/start/${matchId}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
    
            const startMatchData = await startMatchResponse.json();
    
            if (startMatchData && startMatchData.state === "STARTED") {
                setMatch(startMatchData);
    
                startMatchData.players.forEach(player => {
                    if (player.id !== creatorId) {
                        navigation(`/matches/${matchId}`);
                    }
                });
    
                navigation(`/matches/${matchId}`);
            }
        } catch (error) {
            console.error("Error starting match:", error);
        }
    }

    async function leaveMatch(matchId) {
        try {
            const leaveMatchResponse = await fetch(`/api/v1/matches/leave/${matchId}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            const leaveMatchData = await leaveMatchResponse.json();
            if (leaveMatchData) {
                navigation(`/matchList`);
            }
        } catch (error) {
            console.error("Error leaving match:", error);
        }
    }

    async function deleteMatch(matchId) {
        try {
            const deleteMatchResponse = await fetch(`/api/v1/matches/${matchId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${jwt}`,
                    "Content-Type": "application/json"
                },
            });
            if (deleteMatchResponse.ok) {
                navigation(`/`);
            }
        } catch (error) {
            console.error("Error deleting match:", error);
        }
    }

    return (
        <div className="lobby-page-container">
            <div className="lobby-div">
            <h1>{welcome}</h1>
                <div className="players-list">
                    <h3>Jugadores en la sala:</h3>
                    <ul>
                        {players.length === 0 ? (
                            <li>No hay jugadores en la sala</li>
                        ) : (
                            players.map((player, index) => (
                                <li key={index}>
                                    {`${player.user.username} ${player.id === creatorId ? ' ✦' : ''}`}
                                </li>
                            ))
                        )}
                    </ul>
                </div>
                <div className="buttons-container">
                    {creatorCondition && (
                        <button className="btn-iniciar" onClick={() => deleteMatch(matchId)}>Eliminar partida</button>
                    )}
                    {creatorCondition && players.length > 1 && (
                        <button className="btn-iniciar" onClick={() => startMatch(matchId)}>Comenzar partida</button>
                    )}
                    <button className="btn-salir" onClick={() => leaveMatch(matchId)}>Abandonar partida</button>
                </div>
            </div>
            <Modal
                isModalOpen={isLeaveModalOpen}
                toggleModal={() => setIsLeaveModalOpen(!isLeaveModalOpen)}
                onConfirm={() => leaveMatch(selectedMatch)}
            />
            <Modal
                isModalOpen={isDeleteModalOpen}
                toggleModal={() => setIsDeleteModalOpen(!isDeleteModalOpen)}
                onConfirm={() => deleteMatch(selectedMatch)}
            />
        </div>
    );
```


#### Problema que nos hizo realizar la refactorización
Nos dimos cuenta de que, con la forma en que se gestionaban los lobbies de las distintas partidas, estos no se almacenaban si cerrábamos el navegador. Por ello, decidimos replantear su implementación para resolver este problema.

 #### Ventajas que presenta la nueva versión del código respecto de la versión original
El nuevo sistema implementado nos permite visualizar las distintas partidas desde otros dispositivos, sin depender del mismo navegador, lo cual resulta mucho más lógico. Además, facilita el proceso de unirse a las partidas, ya que los jugadores no necesitan preocuparse por ingresar un código; simplemente pueden seleccionar la partida que desean jugar directamente desde un listado.

### Refactorización 6:
En esta refactorización, hemos modificado algunos de los atributos de la clase Match. De esta forma el número mínimo de jugadores de una partida es 1 y el ganador es un atributo opcional. 

#### Estado inicial del código
En el código, solo se incluyen las funciones que han sido modificadas, añadidas o eliminadas.

```Java

package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
@Table(name = "matches")
public class Match extends BaseEntity{

    @Size(min = 2, max = 4, message = "La partida debe tener entre 1 y 4 jugadores")
    @ManyToMany
    @JoinTable(name = "match_players",
    joinColumns = @JoinColumn(name="match_id"),
    inverseJoinColumns = @JoinColumn(name="player_id")
    )
    public List<Player> players;

    @Enumerated(EnumType.STRING)
    MatchState state;

    LocalDateTime startDate;

    LocalDateTime finishDate;

    @ManyToOne(optional=false)
    @JoinColumn(name = "creator_id")
    Player creator;

    @ManyToOne(optional=false)
    @JoinColumn(name = "winner_id")
    Player winner;   
}

```

#### Estado del código refactorizado

```Java

package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
@Table(name = "matches")
public class Match extends BaseEntity{

    @Size(min = 1, max = 4, message = "La partida debe tener entre 1 y 4 jugadores")
    @ManyToMany
    @JoinTable(name = "match_players",
    joinColumns = @JoinColumn(name="match_id"),
    inverseJoinColumns = @JoinColumn(name="player_id")
    )
    public List<Player> players;

    @Enumerated(EnumType.STRING)
    MatchState state;

    LocalDateTime startDate;

    LocalDateTime finishDate;

    @ManyToOne(optional=false)
    @JoinColumn(name = "creator_id")
    Player creator;

    @ManyToOne(optional=true)
    @JoinColumn(name = "winner_id")
    Player winner;   
}

```

#### Problema que nos hizo realizar la refactorización
Nos dimos cuenta de que si el número mínimo de jugadores de una partida eran 2, un usuario no podía crear la partida para que luego el resto de jugadores se unieran ya que solo tendría un jugador la partida(el creador). Esto ocasionaba un error 500 al intentar crear una partida con un solo jugador cuando el mínimo eran 2. Además, el ganador se debe calcular y conocer al finalizar la partida y debe ser desconocido o null al crear la partida. Por ello, se producía un error al crear la partida y no pasarle el ganador ya que este atributo estaba anotado como obligatorio.

#### Ventajas que presenta la nueva versión del código respecto de la versión original
Con estos cambios, se corrigen los errores anteriores y se puede crear una partida sin especificar el ganador y la partida la puede crear un solo jugador para que posteriormente los demás jugadores se unan.



