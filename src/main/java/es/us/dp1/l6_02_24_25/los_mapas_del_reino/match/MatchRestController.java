package es.us.dp1.l6_02_24_25.los_mapas_del_reino.match;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.exceptions.ConflictException;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.exceptions.ResourceNotFoundException;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerService;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/v1/matches")
@Tag(name = "Matches", description = "The Match management API")
@SecurityRequirement(name = "bearerAuth")
public class MatchRestController {

    private final MatchService matchService;
    private final PlayerService playerService;
    private final UserService userService;

    @Autowired
    public MatchRestController(MatchService matchService, PlayerService playerService, UserService userService) {
        this.matchService = matchService;
        this.playerService = playerService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<Match>> findAll() {
        return new ResponseEntity<>((List<Match>) matchService.findAllMatches(), HttpStatus.OK);
    }

    @GetMapping("{matchId}")
    public ResponseEntity<?> findMatchById(@PathVariable("matchId") int matchId) {
        Optional<Match> matchOptional = matchService.findMatchWithPlayersById(matchId);

        if (matchOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Match match = matchOptional.get();

        Integer userId = userService.findCurrentUser().getId();
        System.out.println("Usuario actual: " + userId);

        boolean jugadorEnPartida = match.getPlayers().stream()
                .anyMatch(player -> player.getUser().getId().equals(userId));

        if (!jugadorEnPartida) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("No tienes permiso para acceder a esta partida");
        }

        return ResponseEntity.ok(match);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<Match> createMatch() {
        Match match = new Match();
        Integer userId = userService.findCurrentUser().getId();
        Player player = playerService.findPlayerByUserId(userId);
        List<Player> players = new ArrayList<>();
        players.add(player);
        match.setPlayers(players);
        match.setState(MatchState.CREATED);
        match.setCreator(player);
        match.setWinners(new ArrayList<>());
        match.setStartDate(LocalDateTime.now());
        match.setFinishDate(null);
        match.setCriteriaA1(null);
        match.setCriteriaA2(null);
        match.setCriteriaB1(null);
        match.setCriteriaB2(null);
        match.setCurrentActivePlayer(0);
        match.setCurrentPlayerTurn(0);
        match.setDice(new ArrayList<>());
        match.setRound(0);
        match.setIsLastRound(false);
        match.setIsLastTurn(false);
        match.setTerritory(null);
        matchService.save(match);
        return new ResponseEntity<>(match, HttpStatus.CREATED);
    }

    @GetMapping("/player/{playerId}")
    public ResponseEntity<List<Match>> findMatchsByPlayerId(@PathVariable("playerId") Integer playerId) {
        return new ResponseEntity<>(matchService.findAllMatchesByPlayerId(playerId), HttpStatus.OK);
    }

    @PutMapping("/{matchId}/finish")
    public ResponseEntity<Void> finishMatch(@PathVariable Integer matchId) {
        Optional<Match> matchOptional = matchService.findMatchById(matchId);
        if (matchOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        try {
            matchService.finishMatch(matchId);
            return ResponseEntity.ok().build();
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/created")
    public ResponseEntity<List<Match>> findCreatedMatches() {
        List<Match> matches = matchService.findCreatedMatches();
        List<Match> filteredMatches = matches.stream()
                .filter(match -> !match.getPlayers().isEmpty())
                .toList();
        return new ResponseEntity<>(filteredMatches, HttpStatus.OK);
    }

    @GetMapping("/started")
    public ResponseEntity<List<Match>> findStartedMatchs() {
        return new ResponseEntity<>(matchService.findStartedMatches(), HttpStatus.OK);
    }

    @GetMapping("/finished")
    public ResponseEntity<List<Match>> findFinishedMatchs() {
        return new ResponseEntity<>(matchService.findFinishedMatches(), HttpStatus.OK);
    }

    @PutMapping("/join/{matchId}")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Match> joinMatch(@PathVariable("matchId") Integer matchId) {
        Match match = matchService.findMatchById(matchId).get();
        Integer userId = userService.findCurrentUser().getId();
        Player player = playerService.findPlayerByUserId(userId);
        matchService.addPlayerToMatch(match.getId(), player.getId());
        matchService.save(match);
        return new ResponseEntity<>(match, HttpStatus.OK);
    }

    @PutMapping("/leave/{matchId}")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Match> leaveMatch(@PathVariable("matchId") Integer matchId) {
        Match match = matchService.findMatchById(matchId).orElse(null);
        if (match == null) {
            return new ResponseEntity<>(match, HttpStatus.OK);
        }
        Integer userId = userService.findCurrentUser().getId();
        Player player = playerService.findPlayerByUserId(userId);
        matchService.removePlayerFromMatch(match.getId(), player.getId());

        // Recarga el match para tener la lista actualizada
        match = matchService.findMatchById(matchId).orElse(null);

        if (match == null || match.getPlayers().isEmpty() || match.getPlayers().size() == 1) {
            matchService.delete(matchId);
            return new ResponseEntity<>(match, HttpStatus.OK);
        }

        return new ResponseEntity<>(match, HttpStatus.OK);
    }

    @DeleteMapping("{matchId}")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Void> deleteMatch(@PathVariable("matchId") Integer matchId) {
        matchService.delete(matchId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/start/{matchId}")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Match> startMatch(@PathVariable("matchId") Integer matchId) {
        Match match = matchService.findMatchById(matchId).get();
        match.setState(MatchState.STARTED);
        matchService.save(match);
        return new ResponseEntity<>(match, HttpStatus.OK);
    }

    @PatchMapping("/{matchId}")
    public ResponseEntity<Match> updateMatch(
            @PathVariable Integer matchId,
            @RequestBody MatchUpdateRequest updateRequest) {

        Match match = matchService.findMatchById(matchId)
                .orElseThrow(() -> new ResourceNotFoundException("Match", "ID", matchId));

        Integer userId = userService.findCurrentUser().getId();
        boolean esJugador = match.getPlayers().stream().anyMatch(p -> p.getUser().getId().equals(userId));

        if (!esJugador) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }

        if (!match.getVersion().equals(updateRequest.getVersion())) {
            throw new ConflictException("Concurrent modification of Match! Reload first!");
        }

        try {
            if (updateRequest.getCurrentActivePlayer() != null) {
                match.setCurrentActivePlayer(updateRequest.getCurrentActivePlayer());
            }

            if (updateRequest.getCurrentPlayerTurn() != null) {
                match.setCurrentPlayerTurn(updateRequest.getCurrentPlayerTurn());
            }

            if (updateRequest.getDice() != null) {
                match.setDice(updateRequest.getDice());
            }
            if (updateRequest.getRound() != null) {
                match.setRound(updateRequest.getRound());
            }

            if (updateRequest.getIsLastRound() != null) {
                match.setIsLastRound(updateRequest.getIsLastRound());
            }

            if (updateRequest.getIsLastTurn() != null) {
                match.setIsLastTurn(updateRequest.getIsLastTurn());
            }
            if (updateRequest.getTerritory() != null) {
                match.setTerritory(updateRequest.getTerritory());
            }

            matchService.save(match);

            return ResponseEntity.ok(match);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/{matchId}/winners")
    public ResponseEntity<List<Player>> getWinners(@PathVariable Integer matchId) {
        try {
            List<Player> winners = matchService.getWinners(matchId);
            return ResponseEntity.ok(winners);
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null); // Error genérico
        }
    }

}
