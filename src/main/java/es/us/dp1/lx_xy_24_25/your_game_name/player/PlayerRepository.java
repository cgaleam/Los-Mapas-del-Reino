package es.us.dp1.lx_xy_24_25.your_game_name.player;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;

public interface PlayerRepository extends CrudRepository<Player, Integer> {
    
    Optional<Player> findByUserId(Integer userId);

}
