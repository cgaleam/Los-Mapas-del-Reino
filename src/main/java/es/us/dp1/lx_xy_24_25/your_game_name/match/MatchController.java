package es.us.dp1.lx_xy_24_25.your_game_name.match;

import java.net.URI;
import java.util.List;
import java.util.Optional;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.YamlProcessor.MatchStatus;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/matches")
@Tag(name = "Matches", description = "API for the management of Matches")
@SecurityRequirement(name = "bearerAuth")
public class MatchController {
    MatchService ms;
    @Autowired
    public MatchController(MatchService ms){
        this.ms=ms;
    }

    @GetMapping
    public ResponseEntity<List<Match>> findAll() {
        return new ResponseEntity<>((List<Match>) ms.findAllMatches(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public Match getMatchById(@PathVariable("id")Integer id){
        Optional<Match> m=ms.findMatchById(id);
        if(!m.isPresent())
            throw new ResourceNotFoundException("Match", "id", id);
        return m.get();
    }

    @GetMapping("/player/{id}")
    public ResponseEntity<List<Match>> findMatchesByPlayerId(@PathVariable("id") Integer id){
        return new ResponseEntity<>(ms.findAllMatchesByPlayerId(id), HttpStatus.OK);
    }

    @GetMapping("/created")
    public ResponseEntity<List<Match>> findCreatedMatches(){
        return new ResponseEntity<>(ms.findCreatedMatches(), HttpStatus.OK);
    }

    @GetMapping("/started")
    public ResponseEntity<List<Match>> findStartedMatch(){
        return new ResponseEntity<>(ms.findStartedMatches(), HttpStatus.OK);
    }

    @GetMapping("/finished")
    public ResponseEntity<List<Match>> findFinishedMatch(){
        return new ResponseEntity<>(ms.findFinishedMatches(), HttpStatus.OK);
    }

    @PostMapping()
    public ResponseEntity<Match> createMatch(@Valid @RequestBody Match m){
        m=ms.save(m);
        URI location = ServletUriComponentsBuilder
                    .fromCurrentRequest()
                    .path("/{id}")
                    .buildAndExpand(m.getId())
                .toUri();
        return ResponseEntity.created(location).body(m);
    }

    @PutMapping(value="/{id}")
    public ResponseEntity<Void> updateMatch(@Valid @RequestBody Match m,@PathVariable("id")Integer id){
        Match mToUpdate=getMatchById(id);
        BeanUtils.copyProperties(m,mToUpdate, "id");
        ms.save(mToUpdate);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMatch(@PathVariable("id")Integer id){
        if(getMatchById(id)!=null)
            ms.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/start/{id}")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Match> startmatch(@PathVariable("id") Integer matchId){
        Match match = ms.findMatchById(matchId).get();
        match.setState(MatchState.STARTED);
        ms.save(match);
        return new ResponseEntity<>(match, HttpStatus.OK);
    }
}