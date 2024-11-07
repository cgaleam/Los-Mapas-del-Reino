# Documento de diseño del sistema

_Esta es una plantilla que sirve como guía para realizar este entregable. Por favor, mantén las mismas secciones y los contenidos que se indican para poder hacer su revisión más ágil._ 

## Introducción

Los Mapas Del Reino es un juego de mesa de 1 a 4 jugadores, en el que se juegan con n+1 dados siendo n el número de jugadores. El objetivo de este juego es conseguir el máximo número de puntos a raíz de las combinaciones hechas en el panel de juego, estas combinaciones se reglan por una serie de criterios que se eligen al principio de la partida con una tirada de 4 dados. Hay una serie de poderes en el tablero de la partida que tendrán todos los jugadores cuando pasen por ellos, estos son: +/- 1 y el ?, el primero de ellos te suma 1 o -1 a tu elección en la tirada que quiera, asi puede abarcar más o menos celdas a gusto del jugador, el poder de ? suma todas las combinaciones que hay en el tablero hasta el momento y las cuenta y anota en su casilla correspondiente. La partida termina cuando uno o más jugadores no puedan dibujar territorios en celdas, aunque utilice los poderes de +/- 1. Esto puede suceder cuando dicho jugador o jugadores tengan celdas disponibles, pero no tantas como el número del dado escogido, o el tablero completo. El turno se desarrolla sin que el jugador en cuestión pueda dibujar nada, y al final de éste, la partida finalizará.  

[Enlace al vídeo de explicación de las reglas del juego / partida jugada por el grupo](https://youtu.be/3vbqDzdNn9U)

## Diagrama(s) UML:

### Diagrama de Dominio/Diseño

_En esta sección debe proporcionar un diagrama UML de clases que describa el modelo de dominio, recuerda que debe estar basado en el diagrama conceptual del documento de análisis de requisitos del sistema pero que debe:_
•	_Especificar la direccionalidad de las relaciones (a no ser que sean bidireccionales)_
•	_Especificar la cardinalidad de las relaciones_
•	_Especificar el tipo de los atributos_
•	_Especificar las restricciones simples aplicadas a cada atributo de cada clase de domino_
•	_Incluir las clases específicas de la tecnología usada, como por ejemplo BaseEntity, NamedEntity, etc._
•	_Incluir los validadores específicos creados para las distintas clases de dominio (indicando en su caso una relación de uso con el estereotipo <<validates>>._

_Un ejemplo de diagrama para los ejercicios planteados en los boletines de laboratorio sería (hemos omitido las generalizaciones hacia BaseEntity para simplificar el diagrama):_


_Ej:_

```mermaid
classDiagram
    note "From Duck till Zebra"
    Animal <|-- Duck
    note for Duck "can fly\ncan swim\ncan dive\ncan help in debugging"
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : age
    Animal : gender
    class Duck{
        beakColor        
    }
    class Fish{
       sizeInFeet
    }
    class Zebra{
        is_wild
        
    }
```
_En este caso hemos vuelto a usar mermaid para crear el diagrama de dominio/diseño, pero recuerda que puedes usar cualquier otra herramienta que consideres oportuno para crear tus diagramas e inclurlos en este document como imagen tal y como se explica en [este tutorial](https://www.baeldung.com/ops/github-readme-insert-image)_

### Diagrama de Capas (incluyendo Controladores, Servicios y Repositorios)
En esta sección se proporciona un diagrama UML de clases que describe el conjunto de controladores, servicios y repositorios implementados.

![Diagrama de Capas](images/DiagramaDeCapas.png)

_En este caso, como mermaid no soporta la definición de paquetes, hemos usado una [herramienta muy similar llamada plantUML}(https://www.plantuml.com/). Esta otra herramienta tiene un formulario para visualizar los diagramas previamente disponible en [https://www.plantuml.com/plantuml/uml/}(https://www.plantuml.com/plantuml/uml/). Lo que hemos hecho es preparar el diagrama en ese formulario, y una vez teníamos el diagrama lista, grabarlo en un fichero aparte dentro del propio repositorio, y enlazarlo con el formulario para que éste nos genera la imagen del diagrama usando una funcionalizad que nos permite especificar el código del diagrama a partir de una url. Por ejemplo, si accedes a esta url verás el editor con el código cargado a partir del fichero del repositorio original: [http://www.plantuml.com/plantuml/proxy?cache=no&src=https://raw.githubusercontent.com/gii-is-DP1/group-project-seed/main/docs/diagrams/LayersUMLPackageDiagram.iuml](http://www.plantuml.com/plantuml/proxy?cache=no&src=https://raw.githubusercontent.com/gii-is-DP1/group-project-seed/main/docs/diagrams/LayersUMLPackageDiagram.iuml)._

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

### Patrón: < Nombre del patrón >
*Tipo*: Arquitectónico | de Diseño

*Contexto de Aplicación*

Describir las partes de la aplicación donde se ha aplicado el patrón. Si se considera oportuno especificar el paquete donde se han incluido los elementos asociados a la aplicación del patrón.

*Clases o paquetes creados*

Indicar las clases o paquetes creados como resultado de la aplicación del patrón.

*Ventajas alcanzadas al aplicar el patrón*

Describir porqué era interesante aplicar el patrón.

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

#### Justificación de la solución adoptada
Pese a la dificultad de implementación de la clase Player, nos hemos decantado por darle atributos propios a Player para que la implementación de posibles nuevos atributos sea más sencilla.

## Refactorizaciones aplicadas

### Refactorización 1: 
En esta refactorización añadimos un mapa de parámtros a la partida para ayudar a personalizar la información precalculada de la que partimos en cada fase del juego.
#### Estado inicial del código
```Java 
class Animal
{
}



``` 
_Puedes añadir información sobre el lenguaje concreto en el que está escrito el código para habilitar el coloreado de sintaxis tal y como se especifica en [este tutorial](https://docs.github.com/es/get-started/writing-on-github/working-with-advanced-formatting/creating-and-highlighting-code-blocks)_

#### Estado del código refactorizado

```
código fuente en java, jsx o javascript
```
#### Problema que nos hizo realizar la refactorización
_Ej: Era difícil añadir información para implementar la lógica de negocio en cada una de las fases del juego (en nuestro caso varía bastante)_
#### Ventajas que presenta la nueva versión del código respecto de la versión original
_Ej: Ahora podemos añadir arbitrariamente los datos que nos hagan falta al contexto de la partida para que sea más sencillo llevar a cabo los turnos y jugadas_


