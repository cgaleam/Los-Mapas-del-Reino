package es.us.dp1.l6_02_24_25.los_mapas_del_reino.player;

import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.aspectj.lang.annotation.Before;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import com.fasterxml.jackson.databind.ObjectMapper;

import es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.User;
import es.us.dp1.l6_02_24_25.los_mapas_del_reino.user.UserService;

@SpringBootTest
@AutoConfigureMockMvc
public class PlayerRestControllerTest {

    @MockBean
    private PlayerService playerService;

    @MockBean
    private UserService userService;

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private Player player1;
    private Player player2;
    private User user;

    @BeforeEach
    public void setUp() {
        user = new User();
        user.setId(1);
        user.setUsername("user1");
        user.setPassword("password1");

        player1 = new Player();
        player1.setId(1);
        player1.setFirstName("First1");
        player1.setLastName("Last1");
        player1.setEmail("email1");
        player1.setUser(user);

        player2 = new Player();
        player2.setId(2);
        player2.setFirstName("First2");
        player2.setLastName("Last2");
        player2.setEmail("email2");
        player2.setUser(user);
    }

    @Test
    @WithMockUser(username = "player1", authorities = {"PLAYER"})
    public void testFindAll() throws Exception {
        List<Player> players = List.of(player1, player2);

        when(playerService.findAll()).thenReturn(players);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/players"))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(player1.getId()))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].id").value(player2.getId()));

        verify(playerService, times(1)).findAll();
    }

    @Test
    @WithMockUser(username = "player1", authorities = {"PLAYER"})
    public void testFindById() throws Exception {
        when(playerService.findPlayerById(player1.getId())).thenReturn(player1);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/players/{id}", player1.getId()))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(player1.getId()));

        verify(playerService, times(1)).findPlayerById(player1.getId());
    }


    @Test
    @WithMockUser(username = "player1", authorities = {"PLAYER"})
    public void testFindByUserId() throws Exception {
        when(playerService.findPlayerByUserId(player1.getUser().getId())).thenReturn(player1);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/players/user/{id}", player1.getUser().getId()))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(player1.getId()));

        verify(playerService, times(1)).findPlayerByUserId(player1.getUser().getId());
    }


    



}
