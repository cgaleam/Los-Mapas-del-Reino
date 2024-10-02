# Documento de análisis de requisitos del sistema

_Esta es una plantilla que sirve como guía para realizar este entregable. Por favor, mantén las mismas secciones y los contenidos que se indican para poder hacer su revisión más ágil._ 

## Introducción

_En esta sección debes describir de manera general cual es la funcionalidad del proyecto a rasgos generales. ¿Qué valor puede aportar? ¿Qué objetivos pretendemos alcanzar con su implementación? ¿Cuántos jugadores pueden intervenir en una partida como máximo y como mínimo? ¿Cómo se desarrolla normalmente una partida?¿Cuánto suelen durar?¿Cuando termina la partida?¿Cuantos puntos gana cada jugador o cual es el criterio para elegir al vencedor?_

[Enlace al vídeo de explicación de las reglas del juego / partida jugada por el grupo](http://youtube.com)

## Tipos de Usuarios / Roles

Jugador: Persona que participa en la partida.

Administrador: Persona que gestiona las partidas y jugadores pero no participa en ellas.

Vamos a englobar jugador y administrador en _usuario_. Por tanto, cuando nombremos a un _usuario_ nos referimos tanto a un administrador como a un jugador.

## Historias de Usuario

A continuación se definen todas las historias de usuario a implementar:

#### H1-(ISSUE#ID): Registro [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema me permita registrarme en el juego para poder tener una cuenta.

#### H2-(ISSUE#ID): Registro válido [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema me permita registrar una cuenta al introducir un nombre de usuario, contraseña y correo válidos.

#### H3-(ISSUE#ID): Registro no válido [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema no me permita registar una cuenta cuando al introducir un nombre de usuario, contraseña y correo no válidos y me especifique qué es incorrecto.

#### H4-(ISSUE#ID): Inicio Sesión [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como usuario quiero que el sistema me permita poder iniciar sesión con las mismas credenciales con las que me he registrado.

#### H5-(ISSUE#ID): Inicio sesión no válido [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como usuario quiero que cuando no introduzca las credenciales correctas el sistema no me permita entrar en el juego y me especifique qué es incorrecto.

#### H6-(ISSUE#ID): Visualizar perfil [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como usuario quiero que el sistema me permita visualizar mi perfil.

#### H7-(ISSUE#ID): Editar perfil [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como usuario quiero que el sistema me permita editar mis credenciales.

#### H8-(ISSUE#ID): Crear partida [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema me permita crear una partida.

#### H9-(ISSUE#ID): Generar código [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema me permita generar un código para unirse a una partida ya creada.

#### H10-(ISSUE#ID): Acceder a la partida [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como jugador quiero que el sistema me permita acceder a una partida a partir del código generado para esa partida.

#### H11-(ISSUE#ID): Visualizar partidas creadas [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como administrador quiero que el sistema me permita visualizar todas las partidas creadas por los jugadores.

#### H12-(ISSUE#ID): Visualizar jugadores registrados [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]
Como administrador quiero que el sistema me permita visualizar todos los jugadores que se han registrado en el juego.

#### H13-(ISSUE#ID): Registro [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]


#### H14-(ISSUE#ID): Registro [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]


#### H15-(ISSUE#ID): Registro [https://github.com/gii-is-DP1/DP1-2024-2025--l6-02/issues/39]


















| 

|-----|
|Mockups (prototipos en formato imagen de baja fidelidad) de la interfaz de usuario del sistema|
|Decripción de las interacciones concretas a realizar con la interfaz de usuario del sistema para lleva a cabo la historia. |



## Diagrama conceptual del sistema
_En esta sección debe proporcionar un diagrama UML de clases que describa el modelo de datos a implementar en la aplicación. Este diagrama estará anotado con las restricciones simples (de formato/patrón, unicidad, obligatoriedad, o valores máximos y mínimos) de los datos a gestionar por la aplicación. _

_Recuerde que este es un diagrama conceptual, y por tanto no se incluyen los tipos de los atributos, ni clases específicas de librerías o frameworks, solamente los conceptos del dominio/juego que pretendemos implementar_
Ej:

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
_Si vuestro diagrama se vuelve demasiado complejo, siempre podéis crear varios diagramas para ilustrar todos los conceptos del dominio. Por ejemplo podríais crear un diagrama para cada uno de los módulos que quereis abordar. La única limitación es que hay que ser coherente entre unos diagramas y otros si nos referimos a las mismas clases_

_Puede usar la herramienta de modelado que desee para generar sus diagramas de clases. Para crear el diagrama anterior nosotros hemos usado un lenguaje textual y librería para la generación de diagramas llamada Mermaid_

_Si deseais usar esta herramienta para generar vuestro(s) diagramas con esta herramienta os proporcionamos un [enlace a la documentación oficial de la sintaxis de diagramas de clases de _ermaid](https://mermaid.js.org/syntax/classDiagram.html)_

## Reglas de Negocio
### R-< X > < Nombre Regla de negocio >
_< Descripción de la restricción a imponer >_

_Ej:_ 
### R1 – Diagnósticos imposibles
El diagnóstico debe estar asociado a una enfermedad que es compatible con el tipo de mascota de su visita relacionada. Por ejemplo, no podemos establecer como enfermedad diagnosticada una otitis cuando la visita está asociada a una mascota que es un pez, porque éstos no tienen orejas ni oídos (y por tanto no será uno de los tipos de mascota asociados a la enfermedad otitis en el vademecum).

…

_Muchas de las reglas del juego se transformarán en nuestro caso en reglas de negocio, por ejemplo, “la carta X solo podrá jugarse en la ronda Y si en la ronda anterior se jugó la carta Z”, o “en caso de que un jugador quede eliminado el turno cambia de sentido”_


