package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.util.List;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

public interface MatchRepository extends CrudRepository<Match, Integer> {

    List<Match> findAll();

    @Query("SELECT m FROM Match m JOIN m.players p WHERE p.id = :playerId AND m.state = FINISHED")
    List<Match> findMatchesByPlayerId(@Param("playerId") int playerId);

    @Query("SELECT m FROM Match m WHERE m.state = CREATED")
    List<Match> findCreatedMatches();

    @Query("SELECT m FROM Match m WHERE m.state = STARTED")
    List<Match> findStartedMatches();

    @Query("SELECT m FROM Match m WHERE m.state = FINISHED")
    List<Match> findFinishedMatches();

    @Query("SELECT m FROM Match m JOIN m.players p WHERE p.id = :playerId")
    List<Match> findAllMatchesByPlayerId(@Param("playerId") int playerId);
}

