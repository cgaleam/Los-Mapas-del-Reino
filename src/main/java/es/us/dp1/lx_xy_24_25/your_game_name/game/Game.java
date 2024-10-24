package es.us.dp1.lx_xy_24_25.your_game_name.game;

import java.time.LocalDateTime;
import java.util.List;

import ch.qos.logback.core.util.Duration;
import es.us.dp1.lx_xy_24_25.your_game_name.game.rounds.Round;
import es.us.dp1.lx_xy_24_25.your_game_name.model.NamedEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "games")
public class Game extends NamedEntity{

    @Enumerated(EnumType.STRING)
    private Status estado;
    
    private List<Player> jugadores;
    private Duration duracion;
    private LocalDateTime fecha;
    private Player creador;
    private Player ganador;
    private List<Round> rondas;
    
    
    
}
