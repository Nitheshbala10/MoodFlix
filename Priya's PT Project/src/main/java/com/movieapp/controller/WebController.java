package com.movieapp.controller;

import com.movieapp.model.Movie;
import com.movieapp.model.AdvancedFilter;
import com.movieapp.service.MovieService;
import com.movieapp.service.StatisticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class WebController {

    @Autowired
    private MovieService movieService;

    @Autowired
    private StatisticsService statisticsService;

    @GetMapping("/welcome")
    public Map<String, Object> welcome() {
        Map<String, Object> response = new HashMap<>();
        response.put("lastMood", movieService.getLastMood());
        response.put("movies", movieService.getMoviesByMood(movieService.getLastMood()));
        return response;
    }

    @GetMapping("/search")
    public List<Movie> searchByMood(@RequestParam String mood) {
        return movieService.getMoviesByMood(mood);
    }

    @GetMapping("/movies/search")
    public List<Movie> searchMovies(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Double rating,
            @RequestParam(required = false) Integer year) {
        return movieService.searchMovies(title, rating, year);
    }

    @GetMapping("/movies/recent")
    public List<Movie> getRecentMovies() {
        return movieService.getRecentMovies();
    }

    @GetMapping("/movies/all")
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }

    @GetMapping("/movies/{title}/trailer")
    public Map<String, String> getTrailer(@PathVariable String title) {
        Optional<Movie> movie = movieService.getAllMovies().stream()
            .filter(m -> m.getTitle().equalsIgnoreCase(title))
            .findFirst();
        
        Map<String, String> response = new HashMap<>();
        response.put("trailerUrl", movie.map(Movie::getTrailerUrl).orElse(""));
        return response;
    }

    @GetMapping("/movies/advanced-search")
    public List<Movie> advancedSearch(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String platform,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false) Double maxRating,
            @RequestParam(required = false) Integer minYear,
            @RequestParam(required = false) Integer maxYear,
            @RequestParam(required = false) String mood) {
        
        AdvancedFilter filter = new AdvancedFilter();
        filter.setTitle(title);
        filter.setGenre(genre);
        filter.setPlatform(platform);
        filter.setMinRating(minRating);
        filter.setMaxRating(maxRating);
        filter.setMinYear(minYear);
        filter.setMaxYear(maxYear);
        filter.setMood(mood);
        
        return movieService.advancedSearch(filter);
    }

    @PostMapping("/watch-history")
    public ResponseEntity<?> recordWatch(@RequestBody Map<String, Object> watchData) {
        try {
            String movieTitle = (String) watchData.get("movieTitle");
            int duration = (Integer) watchData.get("duration");
            
            statisticsService.recordWatch(movieTitle, duration);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/statistics")
    public Map<String, Object> getStatistics() {
        return statisticsService.getStatistics();
    }

    @GetMapping("/recent-activity")
    public List<Map<String, Object>> getRecentActivity() {
        return statisticsService.getRecentActivity();
    }
}