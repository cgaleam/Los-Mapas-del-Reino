package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.time.LocalDateTime;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToOne;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
public class Match extends BaseEntity{

    
    MatchState state;

    
    List<Player> players;

    LocalDateTime startDate;

    LocalDateTime finishDate;

    @OneToOne
    Player creator;

    @OneToOne(optional=true)
    Player winner;


    
}
