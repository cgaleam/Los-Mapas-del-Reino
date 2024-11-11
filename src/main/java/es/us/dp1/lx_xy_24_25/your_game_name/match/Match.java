package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.time.LocalDateTime;
import java.util.List;


import org.springframework.format.annotation.DateTimeFormat;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;

import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
@Table(name = "matches")
public class Match extends BaseEntity{

    @Size(min = 2, max = 4, message = "La partida debe tener entre 1 y 4 jugadores")
    @ManyToMany
    @JoinTable(name = "match_players",
    joinColumns = @JoinColumn(name="match_id"),
    inverseJoinColumns = @JoinColumn(name="player_id")
    )
    public List<Player> players;

    @Enumerated(EnumType.STRING)
    MatchState state;
    
    LocalDateTime startDate;

    LocalDateTime finishDate;

    @ManyToOne(optional=false)
    @JoinColumn(name = "creator_id")
    Player creator;

    @ManyToOne(optional=false)
    @JoinColumn(name = "winner_id")
    Player winner;   
}