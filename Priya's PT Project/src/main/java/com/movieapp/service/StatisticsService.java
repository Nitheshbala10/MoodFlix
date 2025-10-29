package com.movieapp.service;

import com.movieapp.model.WatchHistory;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class StatisticsService {
    private List<WatchHistory> watchHistory = new ArrayList<>();
    private Map<String, Integer> movieWatchCount = new HashMap<>();

    public void recordWatch(String movieTitle, int durationMinutes) {
        WatchHistory history = new WatchHistory(movieTitle, LocalDateTime.now(), durationMinutes);
        watchHistory.add(history);
        
        // Update watch count
        movieWatchCount.put(movieTitle, movieWatchCount.getOrDefault(movieTitle, 0) + 1);
    }

    public List<WatchHistory> getWatchHistory() {
        return new ArrayList<>(watchHistory);
    }

    public Map<String, Object> getStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        if (watchHistory.isEmpty()) {
            stats.put("totalWatches", 0);
            stats.put("totalWatchTime", 0);
            stats.put("mostWatchedMovie", "No watches yet");
            stats.put("mostWatchedGenre", "No data");
            return stats;
        }

        // Basic statistics
        stats.put("totalWatches", watchHistory.size());
        stats.put("totalWatchTime", watchHistory.stream().mapToInt(WatchHistory::getWatchDuration).sum());
        
        // Most watched movie
        String mostWatched = movieWatchCount.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("No data");
        stats.put("mostWatchedMovie", mostWatched);
        
        // Watch trend (last 7 days)
        LocalDateTime weekAgo = LocalDateTime.now().minusDays(7);
        long recentWatches = watchHistory.stream()
                .filter(h -> h.getWatchedAt().isAfter(weekAgo))
                .count();
        stats.put("watchesLast7Days", recentWatches);
        
        return stats;
    }

    public List<Map<String, Object>> getRecentActivity() {
        return watchHistory.stream()
                .sorted((a, b) -> b.getWatchedAt().compareTo(a.getWatchedAt()))
                .limit(10)
                .map(h -> {
                    Map<String, Object> activity = new HashMap<>();
                    activity.put("movieTitle", h.getMovieTitle());
                    activity.put("watchedAt", h.getWatchedAt());
                    activity.put("duration", h.getWatchDuration());
                    return activity;
                })
                .collect(Collectors.toList());
    }
}