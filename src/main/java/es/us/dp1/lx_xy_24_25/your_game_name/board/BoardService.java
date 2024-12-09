package es.us.dp1.lx_xy_24_25.your_game_name.board;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.board.cell.Cell;
import es.us.dp1.lx_xy_24_25.your_game_name.board.cell.CellType;
import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.match.MatchRepository;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import es.us.dp1.lx_xy_24_25.your_game_name.player.PlayerRepository;

@Service
public class BoardService {

    private BoardRepository br;
    private PlayerRepository playerRepository;
    private MatchRepository matchRepository;

    @Autowired
    public BoardService(BoardRepository br, PlayerRepository pr, MatchRepository mr) {
        this.br = br;
        this.playerRepository = pr;
        this.matchRepository = mr;
    }
    @Transactional(readOnly = true)
    public List<Board> findAll() {
        return br.findAll();
    }

    @Transactional(readOnly = true)
    public Board findBoardById(Integer id) throws DataAccessException {
        return br.findById(id).orElseThrow(() -> new ResourceNotFoundException("Board", "ID", id));
    }

    @Transactional(readOnly = true)
    public List<Board> findBoardsByPlayerId(Integer id) {
        return br.findByPlayerId(id);
    }

    @Transactional(readOnly = true)
    public List<Board> findBoardsByMatchId(Integer id) {
        return br.findByMatchId(id);
    }

    @Transactional(readOnly = true)
    public Board findBoardByMatchIdAndUserId(Integer matchId, Integer UserId) {
        Integer playerId = playerRepository.findByUserId(UserId).getId();
        return br.findByMatchIdAndPlayerId(matchId, playerId).orElse(null);
    }
    
    @Transactional
    public Board createBoard(BoardDTO boardDTO) {
        Match match = matchRepository.findById(boardDTO.getMatchId())
                .orElseThrow(() -> new RuntimeException("Partida no encontrada"));

        Player player = playerRepository.findById(boardDTO.getPlayerId())
                .orElseThrow(() -> new RuntimeException("Jugador no encontrado"));

        Board board = new Board();
        board.setMatch(match);
        board.setPlayer(player);
        board.setScore(0);
        board.setCriteriaA1(Criteria.valueOf(boardDTO.getCriteriaA1()));
        board.setCriteriaA2(Criteria.valueOf(boardDTO.getCriteriaA2()));
        board.setCriteriaB1(Criteria.valueOf(boardDTO.getCriteriaB1()));
        board.setCriteriaB2(Criteria.valueOf(boardDTO.getCriteriaB2()));
        board.setCell(new ArrayList<>());

        return br.save(board);
    }

    @Transactional(readOnly = true)
    public Board updateBoard(Board board, Integer id) {
        Board boardToUpdate = findBoardById(id);
        BeanUtils.copyProperties(board, boardToUpdate, "id");
        return br.save(boardToUpdate);

    }

    private List<Cell> createInitialCells() {
        List<Cell> casillas = new ArrayList<>();

        int[][] coordinates = {
            {-4, 0, 4}, {-4, 1, 3}, {-4, 2, 2}, {-4, 3, 1}, {-4, 4, 0},
            {-3, -1, 4}, {-3, 0, 3}, {-3, 1, 2}, {-3, 2, 1}, {-3, 3, 0}, {-3, 4, -1},
            {-2, -2, 4}, {-2, -1, 3}, {-2, 0, 2}, {-2, 1, 1}, {-2, 2, 0}, {-2, 3, -1}, {-2, 4, -2},
            {-1, -3, 4}, {-1, -2, 3}, {-1, -1, 2}, {-1, 0, 1}, {-1, 1, 0}, {-1, 2, -1}, {-1, 3, -2}, {-1, 4, -3},
            {0, -4, 4}, {0, -3, 3}, {0, -2, 2}, {0, -1, 1}, {0, 0, 0}, {0, 1, -1}, {0, 2, -2}, {0, 3, -3}, {0, 4, -4},
            {1, -4, 3}, {1, -3, 2}, {1, -2, 1}, {1, -1, 0}, {1, 0, -1}, {1, 1, -2}, {1, 2, -3}, {1, 3, -4},
            {2, -4, 2}, {2, -3, 1}, {2, -2, 0}, {2, -1, -1}, {2, 0, -2}, {2, 1, -3}, {2, 2, -4},
            {3, -4, 1}, {3, -3, 0}, {3, -2, -1}, {3, -1, -2}, {3, 0, -3}, {3, 1, -4},
            {4, -4, 0}, {4, -3, -1}, {4, -2, -2}, {4, -1, -3}, {4, 0, -4}
        };

        for (int[] coord : coordinates) {
            if(coord[0] == 0 && coord[1] == -3 && coord[2] == 3 ||
                coord[0] == 3 && coord[1] == -3 && coord[2] == 0 ||
                coord[0] == -4 && coord[1] == 0 && coord[2] == 4 ||
                coord[0] == 4 && coord[1] == 0 && coord[2] == 4 ||
                coord[0] == -3 && coord[1] == 3 && coord[2] == 0 ||
                coord[0] == 0 && coord[1] == 3 &&coord[2] == -3 ||
                coord[0] == 4 && coord[1] == 0 && coord[2] == -4 
            ) {
                
                casillas.add(new Cell(coord[0], coord[1], coord[2], CellType.POWER_PLUSMINUS));

        }
        else if(coord[0]== 0 && coord[1]==0 && coord[2] == 0 ){

                casillas.add(new Cell (coord[0], coord[1], coord[2], CellType.POWER_INTERROGATION));       
            
        }
        else{
                casillas.add(new Cell(coord[0], coord[1], coord[2], CellType.EMPTY));
        }
        }

        return casillas;
    }

    @Transactional
    public Board addCell(Integer id, List<Integer> coords, String tipoCasilla) {
        Board board = br.findById(id).orElse(null);
        if (board != null) {
            List<Cell> casillas = board.getCell();
            boolean casillaNoEsVacia = casillas.stream().anyMatch(c -> c.getQ() == coords.get(0) && c.getR() == coords.get(1) && c.getS() == coords.get(2) && c.getCellType() != CellType.EMPTY && c.getCellType() != CellType.POWER_PLUSMINUS && c.getCellType() != CellType.POWER_INTERROGATION);  
            Cell casillaSeleccionada = casillas.stream().filter(c -> c.getQ() == coords.get(0) && c.getR() == coords.get(1) && c.getS() == coords.get(2)).findFirst().orElse(null);
            List<int[]> adyacencias = calculateteAdjacency(casillaSeleccionada);
            boolean tableroVacio = board.getCell().stream().allMatch(c -> emptyBoard(c));
            boolean noPuedoColocar = casillas.stream().filter(x-> adyacencias.stream().anyMatch(y-> y[0] == x.getQ() && y[1] == x.getR() && y[2] == x.getS())).allMatch(c -> c.getCellType() == CellType.EMPTY || 
            c.getCellType() == CellType.POWER_PLUSMINUS || c.getCellType() == CellType.POWER_INTERROGATION);
    
            if (!tableroVacio) {
                if(noPuedoColocar){
                    throw new RuntimeException("No se puede colocar una si las adyacentes estan todas vacías.");
                }
                else if(casillaNoEsVacia){
                    throw new RuntimeException("No se puede colocar una casilla en una casilla que no sea vacía.");
                }
                else{
                    List<Cell> casillasUpdateadas = new ArrayList<>(board.getCell().stream()
                    .map(casilla -> changeCell(casilla, coords, tipoCasilla))
                    .collect(Collectors.toList()));
                    board.setCell(casillasUpdateadas);

                }
                    
            }

            else{
            
            List<Cell> casillasUpdateadas = new ArrayList<>(board.getCell().stream()
                    .map(casilla -> changeCell(casilla, coords, tipoCasilla))
                    .collect(Collectors.toList()));
                    board.setCell(casillasUpdateadas);
                }

            
            br.save(board);
        }
        return board;
    }

    @Transactional
    public Board deleteCell(Integer id, List<Integer> coords, String tipoCasilla){
        Board board = br.findById(id).orElse(null);
        if (board != null){
            List<Cell> casillas = board.getCell();
            Cell casillaSeleccionada = casillas.stream().filter(c -> c.getQ() == coords.get(0) && c.getR() == coords.get(1) && c.getS() == coords.get(2)).findFirst().orElse(null);
            if(casillaSeleccionada.getQ() == 0 && casillaSeleccionada.getR() == 0 && casillaSeleccionada.getS() == 0){
                List<Cell> casillasUpdateadas = new ArrayList<>(board.getCell().stream()
                .map(casilla -> changeCell(casilla, coords, "PODER_INTERROGACION"))
                .collect(Collectors.toList()));
                board.setCell(casillasUpdateadas);
            }
            else if(casillaSeleccionada.getQ() == -4 && casillaSeleccionada.getR() == 0 && casillaSeleccionada.getS() == 4 ||
            casillaSeleccionada.getQ() == 4 && casillaSeleccionada.getR() == 0 && casillaSeleccionada.getS() == 4 ||
            casillaSeleccionada.getQ() == -3 && casillaSeleccionada.getR() == 3 && casillaSeleccionada.getS() == 0 ||
            casillaSeleccionada.getQ() == 0 && casillaSeleccionada.getR() == 3 && casillaSeleccionada.getS() == -3 ||
            casillaSeleccionada.getQ() == 4 && casillaSeleccionada.getR() == 0 && casillaSeleccionada.getS() == -4 ||
            casillaSeleccionada.getQ() == -4 && casillaSeleccionada.getR() == 0 && casillaSeleccionada.getS() == 4){
                List<Cell> casillasUpdateadas = new ArrayList<>(board.getCell().stream()
                .map(casilla -> changeCell(casilla, coords, "PODER_MASMENOS"))
                .collect(Collectors.toList()));
                board.setCell(casillasUpdateadas);
            }
            else{
                List<Cell> casillasUpdateadas = new ArrayList<>(board.getCell().stream()
                .map(casilla -> changeCell(casilla, coords, "VACIA"))
                .collect(Collectors.toList()));
                board.setCell(casillasUpdateadas);
            }

        }

        br.save(board);
        return board;

    }


    private Cell changeCell(Cell casilla, List<Integer> coordenada, String tipoCasilla) {
        if (casilla.getQ() == coordenada.get(0) && casilla.getR() == coordenada.get(1)
                && casilla.getS() == coordenada.get(2)) {
            casilla.setCellType(CellType.valueOf(tipoCasilla));
        }

        return casilla;

    }

    private List<int[]> calculateteAdjacency(Cell casilla) {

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

    private boolean emptyBoard(Cell c) {

        return c.getCellType() == CellType.EMPTY || c.getCellType() == CellType.POWER_INTERROGATION
                || c.getCellType() == CellType.POWER_PLUSMINUS;
    }


    @Transactional
    public Board calculateFinalScore(Integer id){
        Board board = br.findById(id).orElse(null);
        int puntos = 0;

        switch (board.getCriteriaA1()) {
            case UNO:
                puntos += CriteriaCalculator.calculateCriteriaA1(board.getCell());
                break;
            case DOS:
                puntos += CriteriaCalculator.calculateCriteriaA2(board.getCell());
                break;
            case TRES:
                puntos += CriteriaCalculator.calculateCriteriaA3(board.getCell());
                break;
            case CUATRO:
                puntos += CriteriaCalculator.calculateCriteriaA4(board.getCell());
                break;
            case CINCO:
                puntos += CriteriaCalculator.calculateCriteriaA5(board.getCell());
                break;
            case SEIS:
                puntos += CriteriaCalculator.calculateCriteriaA6(board.getCell());
                break;
            default:
                break;
        }
        switch (board.getCriteriaA2()) {
            case UNO:
                puntos += CriteriaCalculator.calculateCriteriaA1(board.getCell());
                break;
            case DOS:
                puntos += CriteriaCalculator.calculateCriteriaA2(board.getCell());
                break;
            case TRES:
                puntos += CriteriaCalculator.calculateCriteriaA3(board.getCell());
                break;
            case CUATRO:
                puntos += CriteriaCalculator.calculateCriteriaA4(board.getCell());
                break;
            case CINCO:
                puntos += CriteriaCalculator.calculateCriteriaA5(board.getCell());
                break;
            case SEIS:
                puntos += CriteriaCalculator.calculateCriteriaA6(board.getCell());
                break;
            default:
                break;
        }
        switch (board.getCriteriaB1()) {
            case UNO:
                puntos += CriteriaCalculator.calculateCriteriaB1(board.getCell());
                break;
            case DOS:
                puntos += CriteriaCalculator.calculateCriteriaB2(board.getCell());
                break;
            case TRES:
                puntos += CriteriaCalculator.calculateCriteriaB3(board.getCell());
                break;
            case CUATRO:
                puntos += CriteriaCalculator.calculateCriteriaB4(board.getCell());
                break;
            case CINCO:
                puntos += CriteriaCalculator.calculateCriteriaB5(board.getCell());
                break;
            case SEIS:
                puntos += CriteriaCalculator.calculateCriteriaB6(board.getCell());
                break;
            default:
                break;
        }
        switch (board.getCriteriaB2()) {
            case UNO:
                puntos += CriteriaCalculator.calculateCriteriaA1(board.getCell());
                break;
            case DOS:
                puntos += CriteriaCalculator.calculateCriteriaB2(board.getCell());
                break;
            case TRES:
                puntos += CriteriaCalculator.calculateCriteriaB3(board.getCell());
                break;
            case CUATRO:
                puntos += CriteriaCalculator.calculateCriteriaB4(board.getCell());
                break;
            case CINCO:
                puntos += CriteriaCalculator.calculateCriteriaB5(board.getCell());
                break;
            case SEIS:
                puntos += CriteriaCalculator.calculateCriteriaB6(board.getCell());
                break;
            default:
                break;
        }
        board.setScore(board.getScore()+puntos);
        br.save(board);
        return board;

    }

    @Transactional
    public Board calculateInterrogationScoreCriteriaA(Integer id, Integer criterioA){
        Board board = br.findById(id).orElse(null);
        int puntos = 0;
        switch(criterioA){
            case 1:
                puntos += CriteriaCalculator.calculateCriteriaA1(board.getCell());
                break;
            case 2:
                puntos += CriteriaCalculator.calculateCriteriaA2(board.getCell());
                break;
            case 3:
                puntos += CriteriaCalculator.calculateCriteriaA3(board.getCell());
                break;
            case 4:
                puntos += CriteriaCalculator.calculateCriteriaA4(board.getCell());
                break;
            case 5:
                puntos += CriteriaCalculator.calculateCriteriaA5(board.getCell());
                break;
            case 6:
                puntos += CriteriaCalculator.calculateCriteriaA6(board.getCell());
                break;
            default:
                break;
        }

        board.setScore(board.getScore()+puntos);
        br.save(board);
        return board;
    }

    @Transactional
    public Board calculateInterrogationScoreCriteriaB(Integer id, Integer criterioB){
        Board board = br.findById(id).orElse(null);
        int puntos = 0;
        switch(criterioB){
            case 1:
                puntos += CriteriaCalculator.calculateCriteriaB1(board.getCell());
                break;
            case 2:
                puntos += CriteriaCalculator.calculateCriteriaB2(board.getCell());
                break;
            case 3:
                puntos += CriteriaCalculator.calculateCriteriaB3(board.getCell());
                break;
            case 4:
                puntos += CriteriaCalculator.calculateCriteriaB4(board.getCell());
                break;
            case 5:
                puntos += CriteriaCalculator.calculateCriteriaB5(board.getCell());
                break;
            case 6:
                puntos += CriteriaCalculator.calculateCriteriaB6(board.getCell());
                break;
            default:
                break;
        }

        board.setScore(board.getScore()+puntos);
        br.save(board);
        return board;

    }


    
}
