package es.us.dp1.lx_xy_24_25.your_game_name.turn;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "turn")
public class Turn extends BaseEntity{
    
    TypePlayer typePlayer;

    @ManyToOne
    @JoinColumn(name = "player_id")
    Player player;

}