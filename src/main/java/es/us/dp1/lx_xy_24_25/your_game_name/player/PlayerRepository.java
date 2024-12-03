package es.us.dp1.lx_xy_24_25.your_game_name.player;

import org.springframework.data.jpa.repository.Query;

import org.springframework.data.repository.CrudRepository;

public interface PlayerRepository extends CrudRepository<Player, Integer> {
    
    @Query("SELECT p FROM Player p WHERE p.user.id= :userId")
    Player findByUserId(Integer userId);

}
