package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.time.Duration;
import java.time.LocalDateTime;

import es.us.dp1.lx_xy_24_25.your_game_name.model.NamedEntity;
import jakarta.persistence.Entity;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
@EqualsAndHashCode(of = "id")
public class Match extends NamedEntity{
    MatchState state;
    Integer players;
    Duration duration;
    String creator;
    LocalDateTime date;
    String winner;


    
}
