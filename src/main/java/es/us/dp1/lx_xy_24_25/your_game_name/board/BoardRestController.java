package es.us.dp1.lx_xy_24_25.your_game_name.board;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/v1/board")
@Tag(name = "Board", description = "The Board management API")
@CrossOrigin(origins = "http://localhost:3000")


public class BoardRestController {
    
    
    private final BoardService bs;
    
    @Autowired
    public BoardRestController(BoardService bs) {
        this.bs = bs;
    }
    

}
