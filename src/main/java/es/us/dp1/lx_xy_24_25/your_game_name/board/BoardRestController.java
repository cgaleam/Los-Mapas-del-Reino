package es.us.dp1.lx_xy_24_25.your_game_name.board;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import es.us.dp1.lx_xy_24_25.your_game_name.board.cell.CellRequest;
import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.match.MatchRepository;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import es.us.dp1.lx_xy_24_25.your_game_name.player.PlayerRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/boards")
@Tag(name = "Board", description = "The Board management API")
@CrossOrigin(origins = "http://localhost:3000")


public class BoardRestController {
    
    
    private final BoardService bs;
    private final PlayerRepository playerRepository;
    private final MatchRepository matchRepository;
    private final BoardRepository boardRepository;
    
    private SimpMessagingTemplate template;


    @Autowired
    public BoardRestController(BoardService bs, SimpMessagingTemplate template, PlayerRepository playerRepository, MatchRepository matchRepository, BoardRepository boardRepository) {
        this.bs = bs;
        this.template = template;
        this.playerRepository = playerRepository;
        this.matchRepository = matchRepository;
        this.boardRepository = boardRepository;
    }
    
    @GetMapping()
    public ResponseEntity<List<Board>> findAll() {
        return new ResponseEntity<>((List<Board>) bs.findAll(), HttpStatus.OK);
    }

    @GetMapping("/match/{matchId}")
    public ResponseEntity<List<Board>> findBoardsByMatchId(@PathVariable("matchId") Integer matchId) {
        return new ResponseEntity<>((List<Board>) bs.findBoardsByMatchId(matchId), HttpStatus.OK);
    }

    @GetMapping("/player/{playerId}")
    public ResponseEntity<List<Board>> findBoardsByPlayerId(@PathVariable("playerId") Integer playerId) {
        return new ResponseEntity<>((List<Board>) bs.findBoardsByPlayerId(playerId), HttpStatus.OK);
    }

    @GetMapping("/{matchId}/{playerId}")
    public ResponseEntity<Board> findBoardByMatchIdAndUserId(@PathVariable("matchId") Integer matchId, @PathVariable("playerId") Integer userId) {
        return new ResponseEntity<>(bs.findBoardByMatchIdAndUserId(matchId, userId), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Board> findBoardById(@PathVariable("id") Integer id) {
        return new ResponseEntity<>(bs.findBoardById(id), HttpStatus.OK);
    }

    @PutMapping("/{id}/setCasilla")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Board> addCell(@PathVariable("id") Integer id, @RequestBody @Valid CellRequest request){
        Board updatedBoard = bs.addCell(id, request.getCoordinates(), request.getCellType());
        //template.convertAndSend("/topic/boards/setCasilla/"+id, request);
        return new ResponseEntity<>(updatedBoard, HttpStatus.OK);
    }

    @PutMapping("/{id}/deleteCasilla")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Board> deleteCell(@PathVariable("id") Integer id, @RequestBody @Valid CellRequest request){
        Board updatedBoard = bs.deleteCell(id, request.getCoordinates(), request.getCellType());
        return new ResponseEntity<>(updatedBoard, HttpStatus.OK);
    }

     @PutMapping("/{id}/setPuntuacionFinal")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Board> calculateFinalScore(@PathVariable("id") Integer id){
        Board updatedBoard = bs.calculateFinalScore(id);

        return new ResponseEntity<>(updatedBoard, HttpStatus.OK);

    }

    @PutMapping("/{id}/setPuntuacionInterrogacion/criteriosA/{criterioA}")
    public ResponseEntity<Board> calculateInterrogationScoreCriteriaA(@PathVariable("id") Integer id, @PathVariable("criterioA") Integer criterioA){
        Board updatedBoard = bs.calculateInterrogationScoreCriteriaA(id, criterioA);

        return new ResponseEntity<>(updatedBoard, HttpStatus.OK);

    }

    //este criterio B hacer referencia al dado elegido, dado3 y dado 4 son criterio B, 
    @PutMapping("/{id}/setPuntuacionInterrogacion/criteriosB/{criterioB}")
    public ResponseEntity<Board> calculateInterrogationScoreCriteriaB(@PathVariable("id") Integer id, @PathVariable("criterioB") Integer criterioB){
        Board updatedBoard = bs.calculateInterrogationScoreCriteriaB(id, criterioB);

        return new ResponseEntity<>(updatedBoard, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Board> createBoard(@RequestBody BoardRequest boardRequest) {
        try {
            // Buscar partida y jugador
            Match match = matchRepository.findById(boardRequest.getMatchId())
                    .orElseThrow(() -> new RuntimeException("Partida no encontrada"));
            Player player = playerRepository.findById(boardRequest.getPlayerId())
                    .orElseThrow(() -> new RuntimeException("Jugador no encontrado"));

            // Si los criterios no están definidos en la partida, guardarlos
            if (match.getCriteriaA1() == null || match.getCriteriaA2() == null ||
                    match.getCriteriaB1() == null || match.getCriteriaB2() == null) {

                // Guardar los criterios enviados en la partida
                match.setCriteriaA1(boardRequest.getCriteriaA1());
                match.setCriteriaA2(boardRequest.getCriteriaA2());
                match.setCriteriaB1(boardRequest.getCriteriaB1());
                match.setCriteriaB2(boardRequest.getCriteriaB2());

                matchRepository.save(match); // Actualizar la partida
            }

            // Crear nuevo tablero con los criterios de la partida
            Board board = new Board();
            board.setMatch(match);
            board.setPlayer(player);
            board.setScore(0);
            board.setCriteriaA1(match.getCriteriaA1());
            board.setCriteriaA2(match.getCriteriaA2());
            board.setCriteriaB1(match.getCriteriaB1());
            board.setCriteriaB2(match.getCriteriaB2());

            Board savedBoard = boardRepository.save(board);

            return ResponseEntity.status(HttpStatus.CREATED).body(savedBoard);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @MessageMapping("boards/create/{gameId}")
    @SendTo("/topic/boards/create/{gameId}")
    public BoardDTO returnBoard(@DestinationVariable String gameId, BoardDTO board) {
        return board;
    }

    @DeleteMapping("/{boardId}")
    public ResponseEntity<Void> deleteBoardById(@PathVariable("boardId") Integer boardId) {
        try {
            Optional<Board> boardOptional = boardRepository.findById(boardId);
            if (boardOptional.isPresent()) {
                boardRepository.delete(boardOptional.get());
                return new ResponseEntity<>(HttpStatus.NO_CONTENT);
            } else {
                return new ResponseEntity<>(HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/{boardId}/score")
    public ResponseEntity<Board> updateBoardScore(@PathVariable("boardId") Integer boardId, @RequestBody BoardDTO request) {
        // 1. Obtener el Board de la base de datos
        Board board = boardRepository.findById(boardId).orElseThrow(() -> new ResourceNotFoundException("Board no encontrado"));

        // 2. Asignar la puntuación que viene del body
        board.setScore(request.getScore());

        // 3. Guardar los cambios
        boardRepository.save(board);

        // 4. Devolver el Board ya actualizado (o un mensaje de éxito)
        return ResponseEntity.ok(board);
    }

}
