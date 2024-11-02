package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.time.LocalDateTime;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToOne;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
public class Match extends BaseEntity{

    @Size(min = 2, max = 4, message = "La partida debe tener entre 1 y 4 jugadores")
    @ManyToMany
    @JoinTable(name = "match_players")
    public List<Player> players;

    MatchState state;
    
    LocalDateTime startDate;

    LocalDateTime finishDate;

    @OneToOne
    Player creator;

    @OneToOne(optional=true)
    Player winner;


    
}
