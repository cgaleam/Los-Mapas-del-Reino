package es.us.dp1.lx_xy_24_25.your_game_name.board;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Stack;

import org.jgrapht.Graph;
import org.jgrapht.graph.DefaultEdge;
import org.jgrapht.graph.SimpleGraph;

import es.us.dp1.lx_xy_24_25.your_game_name.board.cell.Cell;
import es.us.dp1.lx_xy_24_25.your_game_name.board.cell.CellType;

public class CriteriaCalculator {
     // 8PV por cada VILLAGE que conecte con RIVER, FOREST MOUNTAIN Y NUNCA CON OTRO VILLAGE.
    public static int calculateCriteriaB6(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> pueblos = casillas.stream().filter(c -> c.getCellType() == CellType.VILLAGE).toList();
        for(Cell pueblo : pueblos){
            int adyMountain = 0;
            int adyRiver = 0;
            int adyForest = 0;
            int adyVillage = 0;
            List<int[]> adyacentes = calculateAdyacencias(pueblo);
            for(int[] ady : adyacentes){
                for(Cell c : casillas){
                    if(c.getQ() == ady[0] && c.getR() == ady[1] && c.getS() == ady[2]){
                        if(c.getCellType() == CellType.MOUNTAIN){
                            adyMountain++;
                        }
                        else if(c.getCellType() == CellType.RIVER){
                            adyRiver++;
                        }
                        else if(c.getCellType() == CellType.FOREST){
                            adyForest++;
                        }
                        else if(c.getCellType() == CellType.VILLAGE){
                            adyVillage++;
                        }
                    }
                }
            }

            if(adyMountain > 0 && adyRiver > 0 && adyForest > 0 && adyVillage == 0){
                puntos += 8;
            }

        }



        return puntos;
    }

    // 2 PV por cada RIVER que conecte con AL MENOS 2 FORESTS O MÁS

    public static int calculateCriteriaB5(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> rios = casillas.stream().filter(c -> c.getCellType() == CellType.RIVER).toList();
        for(Cell rio : rios){
            int adyForest = 0;
            List<int[]> adyacentes = calculateAdyacencias(rio);
            for(int[] ady : adyacentes){
                for(Cell c : casillas){
                    if(c.getQ() == ady[0] && c.getR() == ady[1] && c.getS() == ady[2]){
                        if(c.getCellType() == CellType.FOREST){
                            adyForest++;
                        }
                    }
                }
            }

            if(adyForest >= 2){
                puntos += 2;
            }

        }



        return puntos;
    }

    // 12 PV POR UN CASTLE QUE NO ESTÉ EN EL BORDE QUE TENGA ADYACENTE UNA CASILLA DE CADA TIPO (RIVER, FOREST, MOUNTAIN, LAND, VILLAGE, CASTLE)
    public static int calculateCriteriaB4(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> castillos = casillas.stream().filter(c -> c.getCellType() == CellType.CASTLE).toList();
        for(Cell castillo : castillos){
            if(esBorde(castillo)){
                continue;
            }
            int adyMountain = 0;
            int adyRiver = 0;
            int adyForest = 0;
            int adyLand = 0;
            int adyVillage = 0;
            int adyCastle = 0;
            List<int[]> adyacentes = calculateAdyacencias(castillo);
            for(int[] ady : adyacentes){
                for(Cell c : casillas){
                    if(c.getQ() == ady[0] && c.getR() == ady[1] && c.getS() == ady[2]){
                        if(c.getCellType() == CellType.MOUNTAIN){
                            adyMountain++;
                        }
                        else if(c.getCellType() == CellType.RIVER){
                            adyRiver++;
                        }
                        else if(c.getCellType() == CellType.FOREST){
                            adyForest++;
                        }
                        else if(c.getCellType() == CellType.LAND){
                            adyLand++;
                        }
                        else if(c.getCellType() == CellType.VILLAGE){
                            adyVillage++;
                        }
                        else if(c.getCellType() == CellType.CASTLE){
                            adyCastle++;
                        }
                    }
                }
            }

            if(adyMountain> 0 && adyRiver > 0 && adyForest > 0 && adyLand > 0 && adyVillage > 0 && adyCastle> 0){
                puntos += 12;
            }

        }

        return puntos;
    }

    //10 PV POR CONECTAR DOS CARAS OPUESTAS MEDIANTE FORESTS (ES DECIR QUE HAYA UN CAMINO DE ADYACENCIAS DE FORESTS QUE CONECTE DOS CARAS OPUESTAS DEL TABLERO)
    /*
     * LAS CARAS OPUESTAS SON:
     *  Q = 4 y Q = -4
     * R = 4 y R = -4
     * S = 4 y S = -4
     */
    public static int calculateCriteriaB3(List<Cell> casillas) {
        int puntos = 0;

        Graph<Cell, DefaultEdge> graph = new SimpleGraph<>(DefaultEdge.class);
        for(Cell c : casillas){
            graph.addVertex(c);
        }

        for(Cell c : casillas){
            List<int[]> adyacentes = calculateAdyacencias(c);
            for(int[] ady : adyacentes){
                for(Cell c2 : casillas){
                    if(c2.getQ() == ady[0] && c2.getR() == ady[1] && c2.getS() == ady[2]){
                        graph.addEdge(c, c2);
                    }
                }
            }
        }

        //MIRAR SI HAY UN CAMINO DESDE Q = 4 A Q= -4 CON FORESTS
        // MIRAR SI HAY UN CAMINO DESDE R = 4 A R= -4 CON FORESTS
        // MIRAR SI HAY UN CAMINO DESDE S = 4 A S= -4 CON FORESTS

        List<Cell> startQ4 = casillas.stream().filter(c -> c.getQ() == 4 && c.getCellType() == CellType.FOREST).toList();
        List<Cell> endQ4 = casillas.stream().filter(c -> c.getQ() == -4 && c.getCellType() == CellType.FOREST).toList();
        List<Cell> startR4 = casillas.stream().filter(c -> c.getR() == 4 && c.getCellType() == CellType.FOREST).toList();
        List<Cell> endR4 = casillas.stream().filter(c -> c.getR() == -4 && c.getCellType() == CellType.FOREST).toList();
        List<Cell> startS4 = casillas.stream().filter(c -> c.getS() == 4 && c.getCellType() == CellType.FOREST).toList();
        List<Cell> endS4 = casillas.stream().filter(c -> c.getS() == -4 && c.getCellType() == CellType.FOREST).toList();

        
        for(Cell c1: startQ4){
            boolean hayCamino = false;
            for(Cell c2: endQ4){
                if(existeCaminoForest(graph, c1, c2)){
                    puntos += 10;
                    hayCamino = true;
                    break; // Salir del bucle interior si se encuentra un camino
                }
            }
            if(hayCamino) break; // Salir del bucle exterior si se encuentra un camino
        }

        // Repetir para startR4 y endR4
        for(Cell c1: startR4){
            boolean hayCamino = false;
            for(Cell c2: endR4){
                if(existeCaminoForest(graph, c1, c2)){
                    puntos += 10;
                    hayCamino = true;
                    break; // Salir del bucle interior si se encuentra un camino
                }
            }
            if(hayCamino) break; // Salir del bucle exterior si se encuentra un camino
        }

        // Repetir para startS4 y endS4
        for(Cell c1: startS4){
            boolean hayCamino = false;
            for(Cell c2: endS4){
                if(existeCaminoForest(graph, c1, c2)){
                    puntos += 10;
                    hayCamino = true;
                    break; // Salir del bucle interior si se encuentra un camino
                }
            }
            if(hayCamino) break; // Salir del bucle exterior si se encuentra un camino
        }
        
        return puntos;
    }

    private static boolean existeCaminoForest(Graph<Cell, DefaultEdge> graph, Cell startVertex, Cell endVertex) {
        return busquedaCaminoForest(graph, startVertex, endVertex, new HashSet<>());
    }

    private static boolean busquedaCaminoForest(Graph<Cell, DefaultEdge> graph, Cell current, Cell end, Set<Cell> visited) {
        if (!current.getCellType().equals(CellType.FOREST)) {
            return false; // Si la casilla actual no es de tipo FOREST, no seguir buscando por este camino
        }
        if (current.equals(end)) {
            return true; // Si hemos llegado a la casilla de destino, devolvemos verdadero
        }
        visited.add(current); // Marcar la casilla actual como visitada
        for (DefaultEdge edge : graph.edgesOf(current)) {
            Cell neighbor = graph.getEdgeTarget(edge);
            if (neighbor.equals(current)) {
                neighbor = graph.getEdgeSource(edge);
            }
            if (!visited.contains(neighbor)) {
                if (busquedaCaminoForest(graph, neighbor, end, visited)) {
                    return true;
                }
            }
        }
        visited.remove(current); // Desmarcar la casilla actual antes de retroceder
        return false;
    }


    //1 PV por cada LAND que conecte con AL MENOS UN VILLAGE, 4 PV (ES DECIR 3 EXTRA) SI CONECTA CON DOS CASTLES
    public static int calculateCriteriaB2(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> Lands = casillas.stream().filter(c -> c.getCellType() == CellType.LAND).toList();
        for(Cell land : Lands){
            int adyVillages = 0;
            int adyCastles = 0;
            List<int[]> adyacentes = calculateAdyacencias(land);
            for(int[] ady : adyacentes){
                for(Cell c : casillas){
                    if(c.getQ() == ady[0] && c.getR() == ady[1] && c.getS() == ady[2]){
                        if(c.getCellType() == CellType.VILLAGE){
                            adyVillages++;
                        }
                        else if(c.getCellType() == CellType.CASTLE){
                            adyCastles++;
                        }
                    }
                }
            }

            if(adyVillages > 0){
                puntos += 1;
                if(adyCastles >= 2){
                    puntos += 3;
                }
            }

        }



        return puntos;
    }

    // 1 PV por cada MOUNTAIN en tu grupo mas grande de MOUNTAINS (al menos dos grupos)

    public static int calculateCriteriaB1(List<Cell> casillas) {
        // Filtra las casillas que son de tipo MOUNTAIN
        Graph<Cell, DefaultEdge> graph = new SimpleGraph<>(DefaultEdge.class);
        for(Cell c : casillas){
            graph.addVertex(c);
        }

        for(Cell c : casillas){
            List<int[]> adyacentes = calculateAdyacencias(c);
            for(int[] ady : adyacentes){
                for(Cell c2 : casillas){
                    if(c2.getQ() == ady[0] && c2.getR() == ady[1] && c2.getS() == ady[2]){
                        graph.addEdge(c, c2);
                    }
                }
            }
        }

        Set<Cell> visitadas = new HashSet<>();
        int puntos = 0;

        List<Cell> montanas = casillas.stream().filter(c -> c.getCellType() == CellType.MOUNTAIN).toList();
        Integer cantidadGrupos = 0;
        // Encuentra todos los grupos de MOUNTAINS
        for (Cell casilla : montanas) {
            if (!visitadas.contains(casilla)) {
                int tamañoGrupo = busquedaGruposMountain(graph, casilla, visitadas);
                if (tamañoGrupo > 1) { // Considerar solo grupos con al menos 2 MOUNTAINS
                    puntos = Math.max(puntos, tamañoGrupo);
                    cantidadGrupos++;
                }
            }
        }

        return cantidadGrupos > 1 ? puntos : 0; // El tamaño del mayor grupo de MOUNTAINS
    }

    private static int busquedaGruposMountain(Graph<Cell, DefaultEdge> graph, Cell start, Set<Cell> visitadas) {
        int count = 0;
        Stack<Cell> stack = new Stack<>();
        stack.push(start);

        while (!stack.isEmpty()) {
            Cell current = stack.pop();
            if (!visitadas.contains(current)) {
                visitadas.add(current);
                count++;
                for (DefaultEdge edge : graph.edgesOf(current)) {
                    Cell neighbor = graph.getEdgeTarget(edge);
                    if (neighbor.equals(current)) {
                        neighbor = graph.getEdgeSource(edge);
                    }
                    if (neighbor.getCellType() == CellType.MOUNTAIN && !visitadas.contains(neighbor)) {
                        stack.push(neighbor);
                    }
                }
            }
        }

        return count;
    }

    // 1 PV por cada MOUNTAIN en los bordes del mapa
    public static int calculateCriteriaA6(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> mountains = casillas.stream().filter(c -> c.getCellType() == CellType.MOUNTAIN).toList();
        for(Cell mountain: mountains){
            if(esBorde(mountain)){
                puntos++;
            }
        }

        return puntos;
    }

    // 5 PV por cada grupo de VILLAGES (1 VILLAGE se considera grupo)

    public static int calculateCriteriaA5(List<Cell> casillas) {
        Graph<Cell, DefaultEdge> graph = new SimpleGraph<>(DefaultEdge.class);
        for(Cell c : casillas){
            graph.addVertex(c);
        }

        for(Cell c : casillas){
            List<int[]> adyacentes = calculateAdyacencias(c);
            for(int[] ady : adyacentes){
                for(Cell c2 : casillas){
                    if(c2.getQ() == ady[0] && c2.getR() == ady[1] && c2.getS() == ady[2]){
                        graph.addEdge(c, c2);
                    }
                }
            }
        }

        Set<Cell> visitadas = new HashSet<>();
        int puntos = 0;

        List<Cell> villages = casillas.stream().filter(c -> c.getCellType() == CellType.VILLAGE).toList();
        for (Cell casilla : villages) {
            if (!visitadas.contains(casilla)) {
                int tamañoGrupo = busquedaGruposVillage(graph, casilla, visitadas);
                if (tamañoGrupo >= 1) {
                    puntos+=5;
                }
            }
        }

        return puntos;
    }

    private static int busquedaGruposVillage(Graph<Cell, DefaultEdge> graph, Cell start, Set<Cell> visitadas) {
        int count = 0;
        Stack<Cell> stack = new Stack<>();
        stack.push(start);

        while (!stack.isEmpty()) {
            Cell current = stack.pop();
            if (!visitadas.contains(current)) {
                visitadas.add(current);
                count++;
                for (DefaultEdge edge : graph.edgesOf(current)) {
                    Cell neighbor = graph.getEdgeTarget(edge);
                    if (neighbor.equals(current)) {
                        neighbor = graph.getEdgeSource(edge);
                    }
                    if (neighbor.getCellType() == CellType.VILLAGE && !visitadas.contains(neighbor)) {
                        stack.push(neighbor);
                    }
                }
            }
        }

        return count;
    }

    
    public static int calculateCriteriaA4(List<Cell> casillas) {
        int puntos = 0;
        for(int r = -4; r<5; r++){
            final int finalR = r;
            List<Cell> casillasR = casillas.stream().filter(c -> c.getR() == finalR).toList();
            int landsR = 0;
            int riosR = 0;
            for(Cell c : casillasR){
                if(c.getCellType() == CellType.LAND){
                    landsR++;
                }
                else if(c.getCellType() == CellType.RIVER){
                    riosR++;
                }
            }

            if(landsR > 0 && riosR > 0){
                puntos += 2;
            }
        }
        return puntos;
    }

    public static int calculateCriteriaA3(List<Cell> casillas) {
        Graph<Cell, DefaultEdge> graph = new SimpleGraph<>(DefaultEdge.class);
        for(Cell c : casillas){
            graph.addVertex(c);
        }

        for(Cell c : casillas){
            List<int[]> adyacentes = calculateAdyacencias(c);
            for(int[] ady : adyacentes){
                for(Cell c2 : casillas){
                    if(c2.getQ() == ady[0] && c2.getR() == ady[1] && c2.getS() == ady[2]){
                        graph.addEdge(c, c2);
                    }
                }
            }
        }

        Set<Cell> visitadas = new HashSet<>();
        int puntos = 0;

        List<Cell> forests = casillas.stream().filter(c -> c.getCellType() == CellType.FOREST).toList();
        List<Integer> tamañosGrupos = new ArrayList<>();
        // Encuentra todos los grupos de Forests
        for (Cell casilla : forests) {
            if (!visitadas.contains(casilla)) {
                int tamañoGrupo = busquedaGruposForest(graph, casilla, visitadas);
                if (tamañoGrupo > 1) { // Considerar solo grupos con al menos 2 Forests
                    tamañosGrupos.add(tamañoGrupo);
                }
            }
        }

        if(tamañosGrupos.size() > 1){
            puntos = tamañosGrupos.get(0);
            for(int i = 1; i <= tamañosGrupos.size()-1; i++){
                if(tamañosGrupos.get(i) < puntos){
                    puntos = tamañosGrupos.get(i);
                }
            }
        }
        return puntos*2;
    }

    private static int busquedaGruposForest(Graph<Cell, DefaultEdge> graph, Cell start, Set<Cell> visitadas) {
        int count = 0;
        Stack<Cell> stack = new Stack<>();
        stack.push(start);

        while (!stack.isEmpty()) {
            Cell current = stack.pop();
            if (!visitadas.contains(current)) {
                visitadas.add(current);
                count++;
                for (DefaultEdge edge : graph.edgesOf(current)) {
                    Cell neighbor = graph.getEdgeTarget(edge);
                    if (neighbor.equals(current)) {
                        neighbor = graph.getEdgeSource(edge);
                    }
                    if (neighbor.getCellType() == CellType.FOREST && !visitadas.contains(neighbor)) {
                        stack.push(neighbor);
                    }
                }
            }
        }

        return count;
    }

    // 3 PV por cada LAND que tenga adyacente una MOUNTAIN y un RIVER, si también conecta con un FOREST,son 4 PV (es decir 1 extra)

    public static int calculateCriteriaA2(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> lands = casillas.stream().filter(c -> c.getCellType() == CellType.LAND).toList();
        for(Cell land : lands){
            int adyMountain = 0;
            int adyRiver = 0;
            int adyForest = 0;
            List<int[]> adyacentes = calculateAdyacencias(land);
            for(int[] ady : adyacentes){
                for(Cell c : casillas){
                    if(c.getQ() == ady[0] && c.getR() == ady[1] && c.getS() == ady[2]){
                        if(c.getCellType() == CellType.MOUNTAIN){
                            adyMountain++;
                        }
                        else if(c.getCellType() == CellType.RIVER){
                            adyRiver++;
                        }
                        else if(c.getCellType() == CellType.FOREST){
                            adyForest++;
                        }
                    }
                }
            }

            if(adyMountain > 0 && adyRiver > 0){
                puntos += 3;
                if(adyForest > 0){
                    puntos+=1;
                }
            }

        }



        return puntos;
    }

    // 2PV por cada CASTLE rodeado por 6 casillas QUE NO ESTEN VACIAS

    public static int calculateCriteriaA1(List<Cell> casillas) {
        int puntos = 0;
        List<Cell> castles = casillas.stream().filter(c -> c.getCellType() == CellType.CASTLE).toList();
        for(Cell castle : castles){
            int adyacenciasNoVacias = 0;
            if(esBorde(castle)){
                continue;
            }
            List<int[]> adyacentes = calculateAdyacencias(castle);
            for(int[] ady : adyacentes){
                for(Cell c : casillas){
                    if(c.getQ() == ady[0] && c.getR() == ady[1] && c.getS() == ady[2]){
                        if(c.getCellType() != CellType.EMPTY && c.getCellType() != CellType.POWER_INTERROGATION && c.getCellType() != CellType.POWER_PLUSMINUS){
                            adyacenciasNoVacias++;
                        }
                    }
                }
            }

            if(adyacenciasNoVacias == 6){
                puntos += 2;
            }

        }

        return puntos;
          
    }

    public static boolean esBorde(Cell casilla) {
        return Math.abs(casilla.getQ()) == 4 || Math.abs(casilla.getR()) == 4 || Math.abs(casilla.getS()) == 4;
    }

    public static List<int[]> calculateAdyacencias(Cell casilla) {

        List<int[]> adyacentes = new ArrayList<>();
        int[][] directions = {
            {1, -1, 0}, {1, 0, -1}, {0, 1, -1},
            {-1, 1, 0}, {-1, 0, 1}, {0, -1, 1}
        };

        for (int[] direction : directions) {
            int[] adj = {casilla.getQ() + direction[0], casilla.getR() + direction[1], casilla.getS()
                 + direction[2]};
            adyacentes.add(adj);
        }

        return adyacentes;
    }

}
