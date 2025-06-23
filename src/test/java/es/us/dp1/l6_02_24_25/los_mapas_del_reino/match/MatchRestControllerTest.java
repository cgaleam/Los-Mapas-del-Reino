package es.us.dp1.l6_02_24_25.los_mapas_del_reino.match;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.ArrayList;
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
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultHandlers;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import com.fasterxml.jackson.databind.ObjectMapper;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.Player;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.player.PlayerService;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.User;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.UserService;

@SpringBootTest
@AutoConfigureMockMvc
public class MatchRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private MatchService matchService;

    @MockBean
    private PlayerService playerService;

    @MockBean
    private UserService userService;

    @InjectMocks
    private MatchRestController matchRestController;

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
    }

    @Test
    public void testFindAllSuccess() throws Exception {
        Match match1 = new Match();
        Match match2 = new Match();
        when(matchService.findAllMatches()).thenReturn(Arrays.asList(match1, match2));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/matches"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").value(2));
    }

    @Test
    public void testFindAllNotFound() throws Exception {
        when(matchService.findAllMatches()).thenReturn(Collections.emptyList());

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/matches"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").value(0));
    }

    @Test
    public void testFindMatchByIdSuccess() throws Exception {
        Match match = new Match();
        int matchId = 1;
        when(matchService.findMatchById(matchId)).thenReturn(Optional.of(match));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/matches/{matchId}", matchId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON));
    }

    @Test
    public void testFindMatchByIdNotFound() throws Exception {
        int matchId = 1;
        when(matchService.findMatchById(anyInt())).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/matches/{matchId}", matchId))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    public void testCreateMatchSuccess() throws Exception {
        Match match = new Match();
        match.setId(1); // Configura el ID del Match
        Player player = new Player();
        User user = new User();
        user.setId(123); // Configura el ID del usuario actual

        when(userService.findCurrentUser()).thenReturn(user);
        when(playerService.findPlayerByUserId(user.getId())).thenReturn(player);
        when(matchService.save(any(Match.class))).thenAnswer(invocation -> {
            Match savedMatch = invocation.getArgument(0);
            savedMatch.setId(1); // Simula que el servicio asigna un ID al guardar el Match
            return savedMatch;
        });

        mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/matches")
                .contentType(MediaType.APPLICATION_JSON))
                .andDo(MockMvcResultHandlers.print()) // Imprime la respuesta para depuración
                .andExpect(MockMvcResultMatchers.status().isCreated())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1));
    }

    @Test
    public void testCreateMatchNegative() throws Exception {
        when(userService.findCurrentUser()).thenReturn(null);

        mockMvc.perform(post("/api/v1/matches")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError());
    }

    @Test
    public void testFindMatchsByPlayerIdSuccess() throws Exception {
        int playerId = 1;
        Match match = new Match();
        when(matchService.findAllMatchesByPlayerId(playerId)).thenReturn(Arrays.asList(match));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/matches/player/{playerId}", playerId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").value(1));
    }

    @Test
    public void testFindMatchsByPlayerIdNotFound() throws Exception {
        int playerId = 1;
        when(matchService.findAllMatchesByPlayerId(anyInt())).thenReturn(Collections.emptyList());

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/matches/player/{playerId}", playerId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").value(0));
    }

     @Test
    public void testFindStartedMatchsSuccess() throws Exception {
        Match match = new Match();
        when(matchService.findStartedMatches()).thenReturn(Arrays.asList(match));

        mockMvc.perform(get("/api/v1/matches/started"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testFindStartedMatchsNegative() throws Exception {
        when(matchService.findStartedMatches()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/v1/matches/started"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    public void testFindFinishedMatchsSuccess() throws Exception {
        Match match = new Match();
        when(matchService.findFinishedMatches()).thenReturn(Arrays.asList(match));

        mockMvc.perform(get("/api/v1/matches/finished"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testFindFinishedMatchsNegative() throws Exception {
        when(matchService.findFinishedMatches()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/v1/matches/finished"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    public void testFinishMatchSuccess() throws Exception {
        Match match = new Match();
        match.setState(MatchState.CREATED); // Estado inicial
        int matchId = 1;

        when(matchService.findMatchById(matchId)).thenReturn(Optional.of(match));

        // Simula la actualización de estado al finalizar la partida
        doNothing().when(matchService).finishMatch(matchId);

        mockMvc.perform(MockMvcRequestBuilders.put("/api/v1/matches/{matchId}/finish", matchId))
                .andDo(MockMvcResultHandlers.print()) // Imprime el resultado para depuración
                .andExpect(MockMvcResultMatchers.status().isOk()); // Verifica que la respuesta es 200 OK
    }

    @Test
    public void testFinishMatchNegative() throws Exception {

        when(matchService.findMatchById(anyInt())).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.put("/api/v1/matches/{matchId}/finish", 1))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    public void testJoinMatchSuccess() throws Exception {
        Match match = new Match();
        match.setId(1);
        match.setPlayers(new ArrayList<>());
        Player player = new Player();
        player.setId(10);
        es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.User user = new es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.User();
        user.setId(20);

        when(matchService.findMatchById(1)).thenReturn(Optional.of(match));
        when(userService.findCurrentUser()).thenReturn(user);
        when(playerService.findPlayerByUserId(20)).thenReturn(player);

        mockMvc.perform(put("/api/v1/matches/join/1"))
                .andExpect(status().isOk());
        verify(matchService).addPlayerToMatch(1, 10);
        verify(matchService).save(match);
    }

    @Test
    public void testJoinMatchNegativeMatchNotFound() throws Exception {
        when(matchService.findMatchById(1)).thenReturn(Optional.empty());

        mockMvc.perform(put("/api/v1/matches/1"))
                .andExpect(status().is5xxServerError()); // Puede lanzar excepción por .get()
    }

    @Test
    public void testLeaveMatchSuccess() throws Exception {
        Match match = new Match();
        match.setId(1);
        Player player = new Player();
        player.setId(10);
        match.setPlayers(new ArrayList<>(Arrays.asList(player, new Player())));
        es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.User user = new es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.User();
        user.setId(20);

        when(matchService.findMatchById(1))
                .thenReturn(Optional.of(match)) 
                .thenReturn(Optional.of(match));
        when(userService.findCurrentUser()).thenReturn(user);
        when(playerService.findPlayerByUserId(20)).thenReturn(player);

        mockMvc.perform(put("/api/v1/matches/leave/1"))
                .andExpect(status().isOk());
        verify(matchService).removePlayerFromMatch(1, 10);
        verify(matchService, never()).delete(1);
    }

    @Test
    public void testLeaveMatchNegativeMatchNotFound() throws Exception {
        when(matchService.findMatchById(1)).thenReturn(Optional.empty());

        mockMvc.perform(put("/api/v1/matches/leave/1"))
                .andExpect(status().isOk());
        verify(matchService, never()).removePlayerFromMatch(anyInt(), anyInt());
    }

    @Test
    public void testDeleteMatchSuccess() throws Exception {
        mockMvc.perform(delete("/api/v1/matches/{matchId}", 1))
                .andExpect(status().isNoContent());
    }

    @Test
    public void testDeleteMatchNegative() throws Exception {
        doThrow(new RuntimeException()).when(matchService).delete(anyInt());

        mockMvc.perform(delete("/api/v1/matches/{matchId}", 1))
                .andExpect(status().isInternalServerError());
    }

    @Test
    void getWinnersSuccess() throws Exception {
        Player player = new Player();
        player.setId(1);
        when(matchService.getWinners(1)).thenReturn(List.of(player));

        mockMvc.perform(get("/api/v1/matches/1/winners"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void getWinnersNegative() throws Exception {
        when(matchService.getWinners(1)).thenThrow(new IllegalStateException());

        mockMvc.perform(get("/api/v1/matches/1/winners"))
                .andExpect(status().isBadRequest());
    }
}
