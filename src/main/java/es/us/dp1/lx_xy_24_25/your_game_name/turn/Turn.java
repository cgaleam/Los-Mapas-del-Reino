package es.us.dp1.lx_xy_24_25.your_game_name.turn;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;

@Entity
public class Turn extends BaseEntity{
    
    TypePlayer typePlayer;

    Player player;

}
