package es.us.dp1.lx_xy_24_25.your_game_name.lobby;

import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.Size;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Entity
@Table(name = "lobbies")
public class Lobby extends BaseEntity {

    @Size(min = 2, max = 4, message = "La partida debe tener entre 2 y 4 jugadores")
    @OneToMany
    @JoinTable(name = "lobby_players")
    List<Player> players;
    
    @Enumerated(EnumType.STRING)
    LobbyState state;

    @OneToOne
    Player creator;

    @Size(min=6,max=6)
    String code;

    Boolean isStarted;
}
