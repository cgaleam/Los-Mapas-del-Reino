package es.us.dp1.lx_xy_24_25.your_game_name.board;

import java.util.ArrayList;
import java.util.List;


import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.match.MatchRepository;
import es.us.dp1.lx_xy_24_25.your_game_name.player.Player;
import es.us.dp1.lx_xy_24_25.your_game_name.player.PlayerRepository;

@Service
public class BoardService {

    private BoardRepository br;
    private PlayerRepository playerRepository;
    private MatchRepository matchRepository;

    @Autowired
    public BoardService(BoardRepository br, PlayerRepository pr, MatchRepository mr) {
        this.br = br;
        this.playerRepository = pr;
        this.matchRepository = mr;
    }
    @Transactional(readOnly = true)
    public List<Board> findAll() {
        return br.findAll();
    }

    @Transactional(readOnly = true)
    public Board findBoardById(Integer id) throws DataAccessException {
        return br.findById(id).orElseThrow(() -> new ResourceNotFoundException("Board", "ID", id));
    }

    @Transactional(readOnly = true)
    public List<Board> findBoardsByPlayerId(Integer id) {
        return br.findByPlayerId(id);
    }

    @Transactional(readOnly = true)
    public List<Board> findBoardsByMatchId(Integer id) {
        return br.findByMatchId(id);
    }

    @Transactional(readOnly = true)
    public Board findBoardByMatchIdAndUserId(Integer matchId, Integer UserId) {
        Integer playerId = playerRepository.findByUserId(UserId).getId();
        return br.findByMatchIdAndPlayerId(matchId, playerId).orElse(null);
    }
    

    @Transactional(readOnly = true)
    public Board updateBoard(Board board, Integer id) {
        Board boardToUpdate = findBoardById(id);
        BeanUtils.copyProperties(board, boardToUpdate, "id");
        return br.save(boardToUpdate);

    }
    
}
