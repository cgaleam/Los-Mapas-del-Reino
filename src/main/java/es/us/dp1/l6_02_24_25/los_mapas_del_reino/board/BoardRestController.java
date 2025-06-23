package es.us.dp1.l6_02_24_25.los_mapas_del_reino.board;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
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
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.exceptions.ResourceNotFoundException;
import org.springframework.web.server.ResponseStatusException;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.match.Match;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.match.MatchRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerService;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/v1/boards")
@Tag(name = "Board", description = "The Board management API")
@CrossOrigin(origins = "http://localhost:3000")

public class BoardRestController {

    private final BoardService bs;
    private final UserService us;
    private final PlayerService ps;
    private final PlayerRepository playerRepository;
    private final MatchRepository matchRepository;
    private final BoardRepository boardRepository;

    @Autowired
    public BoardRestController(BoardService bs, UserService us, PlayerService ps,PlayerRepository playerRepository, MatchRepository matchRepository,
            BoardRepository boardRepository) {
        this.bs = bs;
        this.us = us;
        this.ps = ps;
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
    public ResponseEntity<?> findBoardByMatchIdAndUserId(
            @PathVariable("matchId") Integer matchId,
            @PathVariable("playerId") Integer userId) {

        Integer currentUserId = us.findCurrentUser().getId();

        Optional<Match> matchOpt = matchRepository.findById(matchId);
        if (matchOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        if (!currentUserId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("No puedes acceder al tablero de otro jugador");
        }

        return new ResponseEntity<>(bs.findBoardByMatchIdAndUserId(matchId, userId), HttpStatus.OK);
    }


    @GetMapping("/{id}")
    public ResponseEntity<Board> findBoardById(@PathVariable("id") Integer id) {
        return new ResponseEntity<>(bs.findBoardById(id), HttpStatus.OK);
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
    
            Board savedBoard = boardRepository.save(board);
    
            return ResponseEntity.status(HttpStatus.CREATED).body(savedBoard);
        } catch (ResponseStatusException e) {
            throw e; // Lanza la excepción para que Spring maneje el código de estado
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
    public ResponseEntity<Board> updateBoardScore(@PathVariable("boardId") Integer boardId,
            @RequestBody BoardDTO request) {
        // 1. Obtener el Board de la base de datos
        Board board = boardRepository.findById(boardId)
                .orElseThrow(() -> new ResourceNotFoundException("Board no encontrado"));

        // 2. Asignar la puntuación que viene del body
        board.setScore(request.getScore());

        // 3. Guardar los cambios
        boardRepository.save(board);

        // 4. Devolver el Board ya actualizado (o un mensaje de éxito)
        return ResponseEntity.ok(board);
    }

}
