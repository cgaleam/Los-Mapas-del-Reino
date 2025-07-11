# Plan de Pruebas

## 1. Introducción

Este documento describe el plan de pruebas para el proyecto **Mapas del Reino** desarrollado en el marco de la asignatura **Diseño y Pruebas 1** por el grupo **L6-02**. El objetivo del plan de pruebas es garantizar que el software desarrollado cumple con los requisitos especificados en las historias de usuario y que se han realizado las pruebas necesarias para validar su funcionamiento.

## 2. Alcance

El alcance de este plan de pruebas incluye:

- Pruebas unitarias.
  - Pruebas unitarias de backend incluyendo pruebas servicios o repositorios
  - Pruebas unitarias de frontend: pruebas de las funciones javascript creadas en frontend.
  - Pruebas unitarias de interfaz de usuario. Usan la interfaz de usuario de nuestros componentes frontend.
- Pruebas de integración.  En nuestro caso principalmente son pruebas de controladores.

## 3. Estrategia de Pruebas

### 3.1 Tipos de Pruebas

#### 3.1.1 Pruebas Unitarias
Las pruebas unitarias se realizarán para verificar el correcto funcionamiento de los componentes individuales del software. Se utilizarán herramientas de automatización de pruebas como **JUnit** en background.

#### 3.1.2 Pruebas de Integración
Las pruebas de integración se enfocarán en evaluar la interacción entre los distintos módulos o componentes del sistema, nosotros las realizaremos a nivel de API, probando nuestros controladores Spring.

## 4. Herramientas y Entorno de Pruebas

### 4.1 Herramientas
- **Maven**: Gestión de dependencias y ejecución de las pruebas.
- **JUnit**: Framework de pruebas unitarias.
- **Jacoco**: Generación de informes de cobertura de código.
- **Jest**: Framework para pruebas unitarias en javascript.
- **React-test**: Liberaría para la creación de pruebas unitarias de componentes React.

### 4.2 Entorno de Pruebas
Las pruebas se ejecutarán en el entorno de desarrollo y, eventualmente, en el entorno de pruebas del servidor de integración continua.

## 5. Planificación de Pruebas

### 5.1 Cobertura de Pruebas

El informe de cobertura de pruebas es fácil de acceder mediante un Maven verify(mvn verify en consola) y tras esto acceder al index.html y mostrarlo en el server.![Cobertura de pruebas](images/Informe_Jacoco_Julio_Final.png)

### 5.2 Matriz de Trazabilidad

| Historia de Usuario | Prueba | Descripción | Estado |Tipo |
|---------------------|--------|-------------|--------|--------|
| HU6: Consultar usuarios | [TestFindByUserId](./src/test/java/player/PlayerRepositoryTest.java) | Verifica que un administrador pueda consultar un jugador por su id. | Implementada | Unitaria en backend |
| HU8: Actualizar usuarios | [TestUpdatePlayer](./src/test/java/player/PlayerServiceTest.java) | Verifica que un administrador pueda actualizar usuarios para mantener la información de la cuenta actualizada y reflejar cambios relevantes en los roles, permisos o datos personales de los usuarios. | Implementada |Unitaria en backend |
| HU9: Eliminar usuario | [TestDeletePlayer](./src/test/java/player/PlayerServiceTest.java) | Asegura que un administrador pueda eliminar usuarios para que pueda mantener la integridad y seguridad de la plataforma. | Implementada | Unitaria en backend |
| HU10: Crear partida| [TestCreateBoard](./src/test/java/match/MatchRestControllerTest.java) | Verifica que un jugador pueda crear una partida para jugar. | Implementada | Unitaria en backend |
| HU11: Visualizar partidas| [TestFindAllMatches](./src/test/java/match/MatchServiceTest.java) | Verifica que un jugador, al pulsar sobre el botón de 'mis partidas', redirige a una pantalla en la que se me muestran todas las partidas que ha jugado anteriormente con los jugadores y la fecha de finalización. | Implementada |Unitaria en backend |
| HU12: Visualizar partidas finalizadas| [TestFindFinishedMatches](./src/test/java/match/MatchServiceTest.java) | Verifica que un jugador, al pulsar sobre el botón de 'mis partidas', redirige a una pantalla en la que se me muestran las partidas finalizadas que ha jugado anteriormente con los jugadores y la fecha de finalización. | Implementada |Unitaria en backend |
| HU14: Visualizar partidas creadas| [TestFindCreatedMatches](./src/test/java/match/MatchServiceTest.java) | Verifica que un administrador pueda visualizar todas las partidas creadas por los jugadores. | Implementada | Unitaria en backend |
| HU15: Visualizar jugadores registrados | [TestFindAllPlayers](./src/test/java/player/PlayerServiceTest.java) | Verifica que un administrador pueda visualizar todos los jugadores que se han registrado en el juego. | Implementada | Unitaria en backend |
| HU23: Eliminar partida| [TestDeleteMatch](./src/test/java/match/MatchServiceTest.java) | Verifica que un jugador pueda eliminar una partida que no se vaya a jugar para no tener partidas innecesarias en la lista. | Implementada | Unitaria en backend |
| HU24: Crear tablero| [TestCreateBoard](./src/test/java/board/BoardRestControllerTest.java) | Verifica que un jugador pueda crear un tablero único para jugar. | Implementada | Unitaria en backend |
| HU28: Finalizar partida| [TestFinishMatch](./src/test/java/match/MatchRestControllerTest.java) | Verifica que un jugador pueda finalizar una partida al colocar todas las casillas corresponidentes o quedarse sin huecos disponibles para colocar. | Implementada | Unitaria en backend |
| HU30: Verificar partidas en curso| [TestFindStartedMatches](./src/test/java/match/MatchServiceTest.java) | Verifica que un administrador, al pulsar sobre el botón de partidas en curso, redirige a una pantalla en la que se me muestran todas las partidas que se están jugando actualmente con los jugadores que están participando. | Implementada | Unitaria en backend |

### 5.3 Matriz de Trazabilidad entre Pruebas e Historias de Usuario

| Prueba / Historia        |  H6  |  H8  |  H9  |  H10  |  H11  |  H12  |  H14  |  H15  |  H23  |  H24  |  H28  |  H30  |
|--------------------------|------|------|------|-------|-------|-------|-------|-------|-------|-------|-------|-------|            
| TestFindByUserId         |   X  |      |      |       |       |       |       |       |       |       |       |       |
| TestUpdatePlayer         |      |   X  |      |       |       |       |       |       |       |       |       |       |
| TestDeletePlayer         |      |      |   X  |       |       |       |       |       |       |       |       |       |
| TestCreateMatch          |      |      |      |   X   |       |       |       |       |       |       |       |       |
| TestFindAllMatches       |      |      |      |       |   X   |       |       |       |       |       |       |       |
| TestFindFinishedMatches  |      |      |      |       |       |   X   |       |       |       |       |       |       |
| TestFindCreatedMatches   |      |      |      |       |       |       |   X   |       |       |       |       |       |
| TestFindAllPlayers       |      |      |      |       |       |       |       |   X   |       |       |       |       |
| TestDeleteMatch          |      |      |      |       |       |       |       |       |   X   |       |       |       |
| TestCreateBoard          |      |      |      |       |       |       |       |       |       |   X   |       |       |
| TestFindStartedMatches   |      |      |      |       |       |       |       |       |       |       |   X   |       |
| TestFinishMatch          |      |      |      |       |       |       |       |       |       |       |       |   X   |   



## 6. Criterios de Aceptación

- Todas las pruebas unitarias deben pasar con éxito antes de la entrega final del proyecto.
- La cobertura de código debe ser al menos del 70%.
- No debe haber fallos críticos en las pruebas de integración y en la funcionalidad.

## 7. Conclusión

Este plan de pruebas establece la estructura y los criterios para asegurar la calidad del software desarrollado. Es responsabilidad del equipo de desarrollo y pruebas seguir este plan para garantizar la entrega de un producto funcional y libre de errores.
