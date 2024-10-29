package es.us.dp1.lx_xy_24_25.your_game_name.board.cell;

public class Cell {
    
    private Integer q ,r ,s;

    private Territory territory;

    public Cell(Integer q, Integer r, Integer s, Territory territory) {
        this.q = q;
        this.r = r;
        this.s = s;
        this.territory = territory;
    }

    public String toString() {
        return "Casilla [q=" + q + ", r=" + r + ", s=" + s + ", territory=" + territory + "]";
    }
}
