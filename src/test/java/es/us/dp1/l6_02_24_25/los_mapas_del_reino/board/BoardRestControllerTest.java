package es.us.dp1.l6_02_24_25.los_mapas_del_reino.board;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import com.fasterxml.jackson.databind.ObjectMapper;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.match.Match;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.match.MatchRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerRepository;
import org.springframework.web.context.WebApplicationContext;


@SpringBootTest
@AutoConfigureMockMvc
public class BoardRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @InjectMocks
    private BoardRestController boardRestController;

    @MockBean
    private BoardService boardService;

    @MockBean
    private PlayerRepository playerRepository;

    @MockBean
    private MatchRepository matchRepository;

    @MockBean
    private BoardRepository boardRepository;

    private ObjectMapper objectMapper;

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Mock
    private SimpMessagingTemplate messagingTemplate;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders
            .webAppContextSetup(webApplicationContext)
            .build();
            objectMapper = new ObjectMapper();
    }

   @Test
    @WithMockUser(username = "player1", authorities = {"PLAYER"})
    public void testFindAll() throws Exception {
        reset(boardService);
        Board board = new Board();
        board.setId(1);
        Board board2 = new Board();
        board2.setId(2);
        List<Board> boards = List.of(board, board2);
        when(boardService.findAll()).thenReturn(boards);

        mockMvc.perform(get("/api/v1/boards"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));

    }

    @Test
    public void testFindAllBoardsEmpty() throws Exception {
        when(boardService.findAll()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/v1/boards"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    public void testFindBoardsByMatchIdSuccess() throws Exception {
        Board board = new Board();
        int mathcId = 1;
        when(boardService.findBoardsByMatchId(mathcId)).thenReturn(Arrays.asList(board));

        mockMvc.perform(get("/api/v1/boards/match/{matchId}", mathcId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testFindBoardsByMatchIdNotFound() throws Exception {
        when(boardService.findBoardsByMatchId(1)).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/v1/boards/match/{matchId}", 1))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    public void testFindBoardsByPlayerIdSuccess() throws Exception {
        Board board = new Board();
        int playerId= 1;
        when(boardService.findBoardsByPlayerId(playerId)).thenReturn(Arrays.asList(board));

        mockMvc.perform(get("/api/v1/boards/player/{playerId}", playerId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testFindBoardsByPlayerIdNotFound() throws Exception {
        when(boardService.findBoardsByPlayerId(1)).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/v1/boards/player/{playerId}", 1))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    public void testFindBoardByMatchIdAndPlayerIdSuccess() throws Exception {
        Board board = new Board();
        board.setId(1);
        int matchId = 1;
        int playerId = 1;
        when(boardService.findBoardByMatchIdAndUserId(matchId, playerId)).thenReturn(board);

        mockMvc.perform(get("/api/v1/boards/{matchId}/{playerId}", matchId, playerId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    public void testFindBoardByMatchIdAndPlayerIdNotFound() throws Exception {
        when(boardService.findBoardByMatchIdAndUserId(1, 1)).thenReturn(null);

        mockMvc.perform(get("/api/v1/boards/{matchId}/{playerId}", 1, 1))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").doesNotExist());
    }

    @Test
    public void testCreateBoardSuccess() throws Exception {
        BoardRequest boardRequest = new BoardRequest();
        boardRequest.setMatchId(1);
        boardRequest.setPlayerId(1);

        Match match = new Match();
        Player player = new Player();
        Board board = new Board();
        board.setId(1);

        when(matchRepository.findById(1)).thenReturn(Optional.of(match));
        when(playerRepository.findById(1)).thenReturn(Optional.of(player));
        when(boardRepository.save(any(Board.class))).thenReturn(board);

        mockMvc.perform(post("/api/v1/boards")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(boardRequest)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    public void testCreateBoardMatchNegative() throws Exception {
        BoardRequest boardRequest = new BoardRequest();
        boardRequest.setMatchId(1);
        boardRequest.setPlayerId(1);

        when(matchRepository.findById(1)).thenReturn(Optional.empty());

        mockMvc.perform(post("/api/v1/boards")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(boardRequest)))
                .andExpect(status().isInternalServerError());
    }

    @Test
    public void testDeleteBoardByIdSuccess() throws Exception {
        Board board = new Board();
        when(boardRepository.findById(1)).thenReturn(Optional.of(board));

        mockMvc.perform(delete("/api/v1/boards/{boardId}", 1))
                .andExpect(status().isNoContent());
    }

    @Test
    public void testDeleteBoardByIdNegative() throws Exception {
        when(boardRepository.findById(1)).thenReturn(Optional.empty());

        mockMvc.perform(delete("/api/v1/boards/{boardId}", 1))
                .andExpect(status().isNotFound());
    }

    @Test
    public void testUpdateBoardScoreSuccess() throws Exception {
        Integer boardId = 1;
        Integer newScore = 100;
        Board existingBoard = new Board();
        existingBoard.setId(boardId);
        existingBoard.setScore(50);
    
        Board updatedBoard = new Board();
        updatedBoard.setId(boardId);
        updatedBoard.setScore(newScore);
    
        BoardDTO boardDTO = new BoardDTO();
        boardDTO.setScore(newScore);
    
        when(boardRepository.findById(boardId)).thenReturn(Optional.of(existingBoard));
        when(boardRepository.save(any(Board.class))).thenReturn(updatedBoard);
    
        
        mockMvc.perform(put("/api/v1/boards/{boardId}/score", boardId)
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(boardDTO)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(boardId))
            .andExpect(jsonPath("$.score").value(newScore));
    
       
        verify(boardRepository).findById(boardId);
        verify(boardRepository).save(any(Board.class));
    }

    @Test
    public void testUpdateBoardScoreNotFound() throws Exception {
        Integer boardId = 999;
        BoardDTO boardDTO = new BoardDTO();
        boardDTO.setScore(100);
    
        when(boardRepository.findById(boardId)).thenReturn(Optional.empty());
    
    
        mockMvc.perform(put("/api/v1/boards/{boardId}/score", boardId)
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(boardDTO)))
            .andExpect(status().isNotFound());
    
    
        verify(boardRepository).findById(boardId);
        verify(boardRepository, never()).save(any(Board.class));
}

    @Test
    public void testEqualsAndHashCodeBoardDTO() {
        BoardDTO dto1 = new BoardDTO(1, 2, 100, "A1", "A2", "B1", "B2");
        BoardDTO dto2 = new BoardDTO(1, 2, 100, "A1", "A2", "B1", "B2");

        assertEquals(dto1, dto2);
        assertEquals(dto1.hashCode(), dto2.hashCode());
    }

    @Test
    public void testToStringBoardDTO() {
        BoardDTO dto = new BoardDTO(1, 2, 100, "A1", "A2", "B1", "B2");
        String str = dto.toString();
        assertTrue(str.contains("playerId=1"));
        assertTrue(str.contains("matchId=2"));
}


    
}