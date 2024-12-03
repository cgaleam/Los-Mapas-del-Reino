package es.us.dp1.lx_xy_24_25.your_game_name.board.cell;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Cell extends BaseEntity{
    
    private Integer q ,r ,s;

    private CellType cellType;

    public Cell(Integer q, Integer r, Integer s, CellType territory) {
        this.q = q;
        this.r = r;
        this.s = s;
        this.cellType = territory;
    }

    public String toString() {
        return "Cell [q=" + q + ", r=" + r + ", s=" + s + ", cellType=" + cellType + "]";
    }
}
