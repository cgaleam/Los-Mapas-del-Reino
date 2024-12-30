package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.player.PlayerRepository;

@Service
public class MatchService {

    MatchRepository mr;
    PlayerRepository pr;


    @Autowired
    public MatchService(MatchRepository mr, PlayerRepository pr){
        this.mr=mr;
        this.pr=pr;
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
    public void removePlayerFromMatch(Integer matchId, Integer playerId) {
        Match match = mr.findById(matchId).orElse(null);
        if (match != null) {
            match.getPlayers().remove(pr.findById(playerId).orElse(null));
            mr.save(match);
        }
    }

}
