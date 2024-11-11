package es.us.dp1.lx_xy_24_25.your_game_name.player;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;

@Service
public class PlayerService {

    @Autowired
    private PlayerRepository playerRepository;

    @Transactional(readOnly = true)
    public Iterable<Player> findAll() throws DataAccessException {
        return playerRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Player findPlayerById(int id) throws DataAccessException {
        return this.playerRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Player", "ID", id));
    }

    @Transactional(readOnly = true)
    public Player findPlayerByUserId(Integer userId) {
        return playerRepository.findByUserId(userId);

    }

    @Transactional(readOnly = true)
    public Player savePlayer(Player player) throws DataAccessException {
        playerRepository.save(player);
        return player;
    }

    @Transactional(readOnly = true)
    public Player updatePlayer(Player player, int id) throws DataAccessException {
        Player toUpdate = findPlayerById(id);
        BeanUtils.copyProperties(player, toUpdate, "id", "user");
        return savePlayer(toUpdate);
    }

    @Transactional
    public void deletePlayer(int id) throws DataAccessException {
        Player toDelete = findPlayerById(id);
        playerRepository.delete(toDelete);
    }
}