package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MatchService {

    MatchRepository mr;


    @Autowired
    public MatchService(MatchRepository mr){
        this.mr=mr;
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
}
