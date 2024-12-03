package es.us.dp1.lx_xy_24_25.your_game_name.board.cell;

import java.util.List;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CellRequest {
    
    private List<Integer> coordinates;
    private String cellType;

    public CellRequest(List<Integer> coordinates, String cellType) {
        this.coordinates = coordinates;
        this.cellType = cellType;
    }
    
}
