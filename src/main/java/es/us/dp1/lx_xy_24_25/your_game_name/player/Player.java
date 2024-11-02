package es.us.dp1.lx_xy_24_25.your_game_name.player;

import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.board.Board;
import es.us.dp1.lx_xy_24_25.your_game_name.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.turn.Turn;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class Player extends User {

    @ManyToOne(fetch = FetchType.LAZY)
    private Match match;

    @OneToMany(mappedBy = "player", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Turn> turns;

    @OneToOne
    @JoinColumn(name = "board_id")
    private Board board;
}
