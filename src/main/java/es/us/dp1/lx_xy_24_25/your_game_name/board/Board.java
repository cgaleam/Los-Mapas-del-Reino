package es.us.dp1.lx_xy_24_25.your_game_name.board;

import java.util.List;

import jakarta.persistence.ElementCollection;
import jakarta.validation.constraints.Min;
import jakarta.persistence.EnumType;
import es.us.dp1.lx_xy_24_25.your_game_name.board.cell.Cell;
import es.us.dp1.lx_xy_24_25.your_game_name.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "board")
public class Board extends BaseEntity {
    
    @ManyToOne(optional = false)
    @JoinColumn(name = "player_id")
    private Player player;

    @ManyToOne(optional = false)
    @JoinColumn(name = "match_id")
    private Match match;
    
    @Min(0)
    private Integer score;

    @ElementCollection
    private List<Cell> cell;

    @Enumerated(EnumType.STRING)
    private Criteria criteriaA1;

    @Enumerated(EnumType.STRING)
    private Criteria criteriaA2;

    @Enumerated(EnumType.STRING)
    private Criteria criteriaB1;

    @Enumerated(EnumType.STRING)
    private Criteria criteriaB2;
}
