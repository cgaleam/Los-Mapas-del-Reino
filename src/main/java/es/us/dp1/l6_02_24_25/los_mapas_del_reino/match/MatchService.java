package es.us.dp1.l6_02_24_25.los_mapas_del_reino.match;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.board.Board;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.board.BoardRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerRepository;

@Service
public class MatchService {

    MatchRepository mr;
    PlayerRepository pr;
    BoardRepository boardRepository;


    @Autowired
    public MatchService(MatchRepository mr, PlayerRepository pr, BoardRepository boardRepository) {
        this.mr=mr;
        this.pr=pr;
        this.boardRepository = boardRepository;
    }

    @Transactional(readOnly=true)
    public List<Match> findAllMatches(){
    return mr.findAll();
    }

    @Transactional(readOnly=true)
    public Optional<Match> findMatchById(Integer id) {
        return mr.findById(id);
    }

    @Transactional(readOnly = true) 
    public List<Match> findAllMatchesByPlayerId(Integer playerId) {
        return mr.findAllMatchesByPlayerId(playerId);
    }

    @Transactional(readOnly = true)
    public List<Match> findCreatedMatches() {
        return mr.findCreatedMatches();
    }

    @Transactional(readOnly = true)
    public List<Match> findStartedMatches() {
        return mr.findStartedMatches();
    }

    @Transactional(readOnly = true)
    public List<Match> findFinishedMatches() {
        return mr.findFinishedMatches();
    }

    public Optional<Match> findMatchWithPlayersById(Integer id) {
    return mr.findMatchWithPlayersById(id);
    }
    
    @Transactional
    public Match save(Match m) {
        mr.save(m);
        return m;
    }

    @Transactional
    public void delete(Integer id) {
        mr.deleteById(id);
    }

    @Transactional
    public void addPlayerToMatch(Integer matchId, Integer playerId) {

        Match match = mr.findById(matchId).orElse(null);
        if (match != null && match.players.size() < 4 && !match.players.contains(pr.findById(playerId).orElse(null))){
            match.getPlayers().add(pr.findById(playerId).orElse(null));
            mr.save(match);
        }

    }

    @Transactional
    public Match removePlayerFromMatch(Integer matchId, Integer playerId) {
        Match match = mr.findById(matchId).orElse(null);
        Player player = pr.findById(playerId).orElse(null);

        if (match == null || player == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Match or player not found");
        }

        if (!match.getPlayers().contains(player)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Player not in match");
        }

        if (match.getPlayers().size() == 1) {
            mr.delete(match);
            return null;
        }

        match.getPlayers().remove(player);

        if (match.getCreator().getId().equals(player.getId())) {
            match.setCreator(match.getPlayers().get(0));
        }

        Board board = boardRepository.findByMatchIdAndPlayerId(matchId, playerId).orElse(null);
        if (board != null) {
            boardRepository.delete(board);
        }

        return mr.save(match);
    }

    @Transactional
    public void finishMatch(Integer matchId) {
        Match match = mr.findById(matchId).orElse(null);
        match.setState(MatchState.FINISHED);
        match.setFinishDate(LocalDateTime.now());
        mr.save(match);
    }

    @Transactional
    public List<Player> getWinners(Integer matchId) {
        List<Board> boards = boardRepository.findByMatchId(matchId);
        if (boards.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No boards found for match ID " + matchId);
        }

        int maxScore = boards.stream()
                .mapToInt(Board::getScore)
                .max()
                .orElse(0);

        List<Board> boardsGanadores = boards.stream()
                .filter(b -> b.getScore() != null && b.getScore() == maxScore)
                .collect(Collectors.toList());
       
        List<Player> winners = boardsGanadores.stream()
                        .map(Board::getPlayer)
                        .collect(Collectors.toList());
        return winners;
    }
}
