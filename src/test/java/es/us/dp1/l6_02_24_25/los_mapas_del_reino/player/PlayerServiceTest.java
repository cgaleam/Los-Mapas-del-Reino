package es.us.dp1.l6_02_24_25.los_mapas_del_reino.player;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.dao.DataAccessException;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.exceptions.ResourceNotFoundException;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerRepository;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerService;

import java.util.Optional;
import java.util.Collections;

public class PlayerServiceTest {

    @InjectMocks
    private PlayerService playerService;

    @Mock
    private PlayerRepository playerRepository;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testFindAllSuccess() throws DataAccessException {
        when(playerRepository.findAll()).thenReturn(Collections.singletonList(new Player()));
        
        Iterable<Player> players = playerService.findAll();
        
        assertNotNull(players);
        verify(playerRepository, times(1)).findAll();
    }

    @Test
    public void testFindAllDataAccessException() {
        when(playerRepository.findAll()).thenThrow(new DataAccessException("Error") {});
        
        assertThrows(DataAccessException.class, () -> playerService.findAll());
        verify(playerRepository, times(1)).findAll();
    }

    @Test
    public void testFindPlayerByIdSuccess() throws DataAccessException {
        Player player = new Player();
        player.setId(1);
        
        when(playerRepository.findById(1)).thenReturn(Optional.of(player));
        
        Player foundPlayer = playerService.findPlayerById(1);
        
        assertNotNull(foundPlayer);
        assertEquals(1, foundPlayer.getId());
        verify(playerRepository, times(1)).findById(1);
    }

    @Test
    public void testFindPlayerByIdNotFound() {
        when(playerRepository.findById(1)).thenReturn(Optional.empty());
        
        assertThrows(ResourceNotFoundException.class, () -> playerService.findPlayerById(1));
        verify(playerRepository, times(1)).findById(1);
    }

    @Test
    public void testFindPlayerByUserIdSuccess() {
        Player player = new Player();
        player.setId(1);

        when(playerRepository.findByUserId(1)).thenReturn(player);
        
        Player foundPlayer = playerService.findPlayerByUserId(1);

        assertNotNull(foundPlayer);
        assertEquals(1, foundPlayer.getId());
        verify(playerRepository, times(1)).findByUserId(1);
    }

    @Test
    public void testFindPlayerByUserIdNotFound() {
        when(playerRepository.findByUserId(1)).thenReturn(null);

        Player foundPlayer = playerService.findPlayerByUserId(1);

        assertNull(foundPlayer);
        verify(playerRepository, times(1)).findByUserId(1);
    }

    @Test
    public void testSavePlayerSuccess() throws DataAccessException {
        Player player = new Player();

        when(playerRepository.save(player)).thenReturn(player);
        
        Player savedPlayer = playerService.savePlayer(player);

        assertNotNull(savedPlayer);
        verify(playerRepository, times(1)).save(player);
    }

    @Test
    public void testSavePlayerDataAccessException() {
        Player player = new Player();

        when(playerRepository.save(player)).thenThrow(new DataAccessException("Error") {});
        
        assertThrows(DataAccessException.class, () -> playerService.savePlayer(player));
        verify(playerRepository, times(1)).save(player);
    }

    @Test
    public void testUpdatePlayerSuccess() throws DataAccessException {
        Player player = new Player();
        player.setId(1);

        Player existingPlayer = new Player();
        existingPlayer.setId(1);

        when(playerRepository.findById(1)).thenReturn(Optional.of(existingPlayer));
        when(playerRepository.save(existingPlayer)).thenReturn(existingPlayer);

        Player updatedPlayer = playerService.updatePlayer(player, 1);

        assertNotNull(updatedPlayer);
        verify(playerRepository, times(1)).findById(1);
        verify(playerRepository, times(1)).save(existingPlayer);
    }

    @Test
    public void testUpdatePlayerNotFound() {
        Player player = new Player();
        player.setId(1);

        when(playerRepository.findById(1)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> playerService.updatePlayer(player, 1));
        verify(playerRepository, times(1)).findById(1);
    }

    @Test
    public void testDeletePlayerSuccess() throws DataAccessException {
        Player player = new Player();
        player.setId(1);

        when(playerRepository.findById(1)).thenReturn(Optional.of(player));

        playerService.deletePlayer(1);

        verify(playerRepository, times(1)).findById(1);
        verify(playerRepository, times(1)).delete(player);
    }

    @Test
    public void testDeletePlayerNotFound() {
        when(playerRepository.findById(1)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> playerService.deletePlayer(1));
        verify(playerRepository, times(1)).findById(1);
    }
}
