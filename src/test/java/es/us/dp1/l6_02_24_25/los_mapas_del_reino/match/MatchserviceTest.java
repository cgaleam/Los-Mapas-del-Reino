package es.us.dp1.l6_02_24_25.los_mapas_del_reino.match;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.dao.DataAccessException;
import org.springframework.web.server.ResponseStatusException;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.board.Board;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.board.BoardRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerRepository;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

public class MatchserviceTest {

    @InjectMocks
    private MatchService matchService;

    @Mock
    private MatchRepository matchRepository;

    @Mock
    private PlayerRepository playerRepository;

    @Mock
    private BoardRepository boardRepository;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }
    
    @Test
    public void testFindAllMatchesSuccess() {
        when(matchRepository.findAll()).thenReturn(Collections.singletonList(new Match()));

        List<Match> matches = matchService.findAllMatches();

        assertNotNull(matches);
        assertFalse(matches.isEmpty());
        verify(matchRepository, times(1)).findAll();
    }

    @Test
    public void testFindMatchByIdSuccess() {
        Match match = new Match();
        match.setId(1);

        when(matchRepository.findById(1)).thenReturn(Optional.of(match));

        Optional<Match> foundMatch = matchService.findMatchById(1);

        assertTrue(foundMatch.isPresent());
        assertEquals(1, foundMatch.get().getId());
        verify(matchRepository, times(1)).findById(1);
    }

    @Test
    public void testFindMatchByIdNotFound() {
        when(matchRepository.findById(1)).thenReturn(Optional.empty());

        Optional<Match> foundMatch = matchService.findMatchById(1);

        assertFalse(foundMatch.isPresent());
        verify(matchRepository, times(1)).findById(1);
    }

    @Test
    public void testFindAllMatchesByPlayerIdSuccess() {
        Match match = new Match();
        match.setId(1);

        when(matchRepository.findAllMatchesByPlayerId(1)).thenReturn(Collections.singletonList(match));

        List<Match> matches = matchService.findAllMatchesByPlayerId(1);

        assertNotNull(matches);
        assertEquals(1, matches.size());
        verify(matchRepository, times(1)).findAllMatchesByPlayerId(1);
    }

    @Test
    public void testFindAllMatchesByPlayerIdNotFound() {
        when(matchRepository.findAllMatchesByPlayerId(1)).thenReturn(Collections.emptyList());

        List<Match> matches = matchService.findAllMatchesByPlayerId(1);

        assertNotNull(matches);
        assertTrue(matches.isEmpty());
        verify(matchRepository, times(1)).findAllMatchesByPlayerId(1);
    }

    @Test
    public void testFindCreatedMatchesSuccess() {
        when(matchRepository.findCreatedMatches()).thenReturn(Collections.singletonList(new Match()));

        List<Match> matches = matchService.findCreatedMatches();

        assertNotNull(matches);
        assertFalse(matches.isEmpty());
        verify(matchRepository, times(1)).findCreatedMatches();
    }

    @Test
    public void testFindStartedMatchesSuccess() {
        when(matchRepository.findStartedMatches()).thenReturn(Collections.singletonList(new Match()));

        List<Match> matches = matchService.findStartedMatches();

        assertNotNull(matches);
        assertFalse(matches.isEmpty());
        verify(matchRepository, times(1)).findStartedMatches();
    }

    @Test
    public void testFindFinishedMatchesSuccess() {
        when(matchRepository.findFinishedMatches()).thenReturn(Collections.singletonList(new Match()));

        List<Match> matches = matchService.findFinishedMatches();

        assertNotNull(matches);
        assertFalse(matches.isEmpty());
        verify(matchRepository, times(1)).findFinishedMatches();
    }

    @Test
    public void testSaveMatchSuccess() {
        Match match = new Match();

        when(matchRepository.save(match)).thenReturn(match);

        Match savedMatch = matchService.save(match);

        assertNotNull(savedMatch);
        verify(matchRepository, times(1)).save(match);
    }

    @Test
    public void testSaveMatchDataAccessException() {
        Match match = new Match();

        when(matchRepository.save(match)).thenThrow(new DataAccessException("Error") {});

        assertThrows(DataAccessException.class, () -> matchService.save(match));
        verify(matchRepository, times(1)).save(match);
    }

    @Test
    public void testDeleteMatchSuccess() {
        doNothing().when(matchRepository).deleteById(1);

        matchService.delete(1);

        verify(matchRepository, times(1)).deleteById(1);
    }

    @Test
    public void testDeleteMatchDataAccessException() {
        doThrow(new DataAccessException("Error") {}).when(matchRepository).deleteById(1);

        assertThrows(DataAccessException.class, () -> matchService.delete(1));
        verify(matchRepository, times(1)).deleteById(1);
    }

    @Test
    public void testAddPlayerToMatchSuccess() {
        Match match = new Match();
        match.setPlayers(new ArrayList<>());
        Player player = new Player();
        player.setId(1);

        when(matchRepository.findById(1)).thenReturn(Optional.of(match));
        when(playerRepository.findById(1)).thenReturn(Optional.of(player));

        matchService.addPlayerToMatch(1, 1);

        assertTrue(match.getPlayers().contains(player));
        verify(matchRepository).save(match);
    }

    @Test
    public void testAddPlayerToMatchNegativeMatchNotFound() {
        when(matchRepository.findById(1)).thenReturn(Optional.empty());
        matchService.addPlayerToMatch(1, 1);
        verify(matchRepository, never()).save(any());
    }

     @Test
    public void testAddPlayerToMatchNegativePlayerAlreadyInMatch() {
        Player player = new Player();
        player.setId(1);
        Match match = new Match();
        match.setPlayers(new ArrayList<>(List.of(player)));

        when(matchRepository.findById(1)).thenReturn(Optional.of(match));
        when(playerRepository.findById(1)).thenReturn(Optional.of(player));

        matchService.addPlayerToMatch(1, 1);

        verify(matchRepository, never()).save(any());
    }

    @Test
    public void testAddPlayerToMatchNegativeMatchFull() {
        Match match = new Match();
        List<Player> players = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            Player p = new Player();
            p.setId(i);
            players.add(p);
        }
        match.setPlayers(players);
        Player player = new Player();
        player.setId(5);

        when(matchRepository.findById(1)).thenReturn(Optional.of(match));
        when(playerRepository.findById(5)).thenReturn(Optional.of(player));

        matchService.addPlayerToMatch(1, 5);

        verify(matchRepository, never()).save(any());
    }

     @Test
    public void testRemovePlayerFromMatchSuccess() {
        Player player = new Player();
        player.setId(1);
        Match match = new Match();
        match.setPlayers(new ArrayList<>(List.of(player)));

        when(matchRepository.findById(1)).thenReturn(Optional.of(match));
        when(playerRepository.findById(1)).thenReturn(Optional.of(player));

        matchService.removePlayerFromMatch(1, 1);

        assertFalse(match.getPlayers().contains(player));
        verify(matchRepository).save(match);
    }

    @Test
    public void testRemovePlayerFromMatchNegativeMatchNotFound() {
        when(matchRepository.findById(1)).thenReturn(Optional.empty());
        matchService.removePlayerFromMatch(1, 1);
        verify(matchRepository, never()).save(any());
    }

    @Test
    public void testGetWinnersSuccess() {
        Player player1 = new Player();
        Player player2 = new Player();
        Board board1 = new Board();
        board1.setPlayer(player1);
        board1.setScore(10);
        Board board2 = new Board();
        board2.setPlayer(player2);
        board2.setScore(10);

        when(boardRepository.findByMatchId(1)).thenReturn(List.of(board1, board2));

        List<Player> winners = matchService.getWinners(1);

        assertTrue(winners.contains(player1));
        assertTrue(winners.contains(player2));
    }

    @Test
    public void testGetWinnersNegativeNoBoards() {
        when(boardRepository.findByMatchId(1)).thenReturn(Collections.emptyList());
        assertThrows(ResponseStatusException.class, () -> matchService.getWinners(1));
    }

}
