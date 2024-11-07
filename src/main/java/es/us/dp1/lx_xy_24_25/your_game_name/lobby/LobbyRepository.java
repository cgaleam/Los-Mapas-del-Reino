package es.us.dp1.lx_xy_24_25.your_game_name.lobby;

import java.util.Optional;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface LobbyRepository extends CrudRepository<Lobby, Integer> {

    @Query("SELECT l FROM Lobby l WHERE l.code = :code")
    Optional<Lobby> findByCode(String code);  
    
}
