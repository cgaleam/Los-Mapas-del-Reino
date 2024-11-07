package es.us.dp1.lx_xy_24_25.your_game_name.lobby;

import java.net.URISyntaxException;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/lobbies")
@Tag(name = "Lobbies", description = "API for the management of Lobbies")
@SecurityRequirement(name = "bearerAuth")
public class LobbyController {

    LobbyService ls;    
    
    @Autowired
    public LobbyController(LobbyService ls){
        this.ls=ls;
    }

    @PostMapping()
	@ResponseStatus(HttpStatus.CREATED)
	public ResponseEntity<Lobby> create(@RequestBody @Valid Lobby lobby) throws URISyntaxException {
		Lobby newLobby = new Lobby();
		BeanUtils.copyProperties(lobby, newLobby, "id");
		newLobby.setCode(lobby.getCode());
        newLobby.setCreator(lobby.getCreator());
        newLobby.setIsStarted(lobby.getIsStarted());
        newLobby.setPlayers(lobby.getPlayers());
        newLobby.setState(lobby.getState());
		Lobby savedLobby = this.ls.save(newLobby);

		return new ResponseEntity<>(savedLobby, HttpStatus.CREATED);
	}

    @PostMapping("/join/{code}")
    public ResponseEntity<Lobby> joinLobby(@PathVariable("code") String code, @RequestBody @Valid Player player) {
        Lobby lobby = ls.getLobbyByCode(code);
        if (lobby == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
        if (lobby.getPlayers().contains(player)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(null);
        }
        lobby.getPlayers().add(player);
        ls.save(lobby);

        return ResponseEntity.ok(lobby);
    }


}
