package es.us.dp1.l6_02_24_25.los_mapas_del_reino.board;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.exceptions.ResourceNotFoundException;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.match.Match;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.match.MatchRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerRepository;

public class BoardServiceTest {

    @Mock
    private BoardRepository boardRepository;

    @Mock
    private PlayerRepository playerRepository;

    @Mock
    private MatchRepository matchRepository;

    @InjectMocks
    private BoardService boardService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testFindAllSuccess() {
        Board board1 = new Board();
        Board board2 = new Board();
        when(boardRepository.findAll()).thenReturn(Arrays.asList(board1, board2));

        List<Board> boards = boardService.findAll();
        assertNotNull(boards);
        assertEquals(2, boards.size());
    }

    @Test
    public void testFindAllNotFound() {
        when(boardRepository.findAll()).thenReturn(Collections.emptyList());

        List<Board> boards = boardService.findAll();
        assertNotNull(boards);
        assertTrue(boards.isEmpty());
    }

    @Test
    public void testFindBoardByIdSuccess() {
        Board board = new Board();
        when(boardRepository.findById(anyInt())).thenReturn(Optional.of(board));

        Board result = boardService.findBoardById(1);
        assertNotNull(result);
        assertEquals(board, result);
    }

    @Test
    public void testFindBoardByIdNotFound() {
        when(boardRepository.findById(anyInt())).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> {
            boardService.findBoardById(1);
        });
    }

    @Test
    public void testFindBoardsByPlayerIdSuccess() {
        Board board = new Board();
        when(boardRepository.findByPlayerId(anyInt())).thenReturn(Arrays.asList(board));

        List<Board> boards = boardService.findBoardsByPlayerId(1);
        assertNotNull(boards);
        assertEquals(1, boards.size());
    }

    @Test
    public void testFindBoardsByPlayerIdNotFound() {
        when(boardRepository.findByPlayerId(anyInt())).thenReturn(Collections.emptyList());

        List<Board> boards = boardService.findBoardsByPlayerId(1);
        assertNotNull(boards);
        assertTrue(boards.isEmpty());
    }

    @Test
    public void testFindBoardsByMatchIdSuccess() {
        Board board = new Board();
        when(boardRepository.findByMatchId(anyInt())).thenReturn(Arrays.asList(board));

        List<Board> boards = boardService.findBoardsByMatchId(1);
        assertNotNull(boards);
        assertEquals(1, boards.size());
    }

    @Test
    public void testFindBoardsByMatchIdNotFound() {
        when(boardRepository.findByMatchId(anyInt())).thenReturn(Collections.emptyList());

        List<Board> boards = boardService.findBoardsByMatchId(1);
        assertNotNull(boards);
        assertTrue(boards.isEmpty());
    }

    @Test
    public void testFindBoardByMatchIdAndUserIdSuccess() {

        Player player = new Player();
        player.setId(1);
        Board board = new Board();
        when(matchRepository.existsById(1)).thenReturn(true);
        when(playerRepository.findByUserId(anyInt())).thenReturn(player);
        when(boardRepository.findByMatchIdAndPlayerId(anyInt(), anyInt())).thenReturn(Optional.of(board));

        Board result = boardService.findBoardByMatchIdAndUserId(1, 1);
        assertNotNull(result);
        assertEquals(board, result);
    }

    @Test
    public void testFindBoardByMatchIdAndUserIdNotFound() {
        Player player = new Player();
        player.setId(1);
        when(playerRepository.findByUserId(anyInt())).thenReturn(player);
        when(matchRepository.existsById(1)).thenReturn(true);
        when(boardRepository.findByMatchIdAndPlayerId(anyInt(), anyInt())).thenReturn(Optional.empty());

        ResourceNotFoundException exception = assertThrows(ResourceNotFoundException.class, () -> {
        boardService.findBoardByMatchIdAndUserId(1, 1);
        });
    
        assertEquals("Board not found with MatchId and PlayerId: '1, 1'", exception.getMessage());
        
        verify(matchRepository).existsById(1);
        verify(playerRepository).findByUserId(1);
        verify(boardRepository).findByMatchIdAndPlayerId(1, 1);
    }

    @Test
    public void testUpdateBoardSuccess() {
        Board board = new Board();
        Board updatedBoard = new Board();
        when(boardRepository.findById(anyInt())).thenReturn(Optional.of(board));
        when(boardRepository.save(any(Board.class))).thenReturn(updatedBoard);

        Board result = boardService.updateBoard(updatedBoard, 1);
        assertNotNull(result);
        assertEquals(updatedBoard, result);
    }

    @Test
    public void testUpdateBoardNotFound() {
        Board updatedBoard = new Board();
        when(boardRepository.findById(anyInt())).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> {
            boardService.updateBoard(updatedBoard, 1);
        });
    }
}
