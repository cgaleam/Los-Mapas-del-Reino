package es.us.dp1.lx_xy_24_25.your_game_name.lobby;


import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;

@Service
public class LobbyService {
    
    LobbyRepository lr;

    @Autowired
    public LobbyService(LobbyRepository lr){
        this.lr=lr;
    }

    public Lobby getLobbyByCode(String code) {
        return lr.findByCode(code).get();
    }


    public boolean joinLobby(String code, Player player) {
        Optional<Lobby> lobbyOptional = lr.findByCode(code);
        if (lobbyOptional.isPresent() && !lobbyOptional.get().getIsStarted()) {
            Lobby lobby = lobbyOptional.get();
            lobby.getPlayers().add(player);
            lr.save(lobby);
            return true;
        }
        return false;
    }

    public String generateUniqueCode() {
        return UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }

    public Lobby save(Lobby lobby) {
        return lr.save(lobby);
    }
}
