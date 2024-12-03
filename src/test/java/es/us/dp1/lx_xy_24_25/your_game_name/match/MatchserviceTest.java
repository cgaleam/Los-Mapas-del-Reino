package es.us.dp1.lx_xy_24_25.your_game_name.match;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import es.us.dp1.lx_xy_24_25.your_game_name.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.match.MatchRepository;
import es.us.dp1.lx_xy_24_25.your_game_name.match.MatchService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.dao.DataAccessException;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

public class MatchserviceTest {

    @InjectMocks
    private MatchService matchService;

    @Mock
    private MatchRepository matchRepository;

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
}
