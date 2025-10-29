package com.movieapp.model;

import java.time.LocalDateTime;

public class WatchHistory {
    private String movieTitle;
    private LocalDateTime watchedAt;
    private int watchDuration; // in minutes
    private String userId; // For future multi-user support

    public WatchHistory() {}

    public WatchHistory(String movieTitle, LocalDateTime watchedAt, int watchDuration) {
        this.movieTitle = movieTitle;
        this.watchedAt = watchedAt;
        this.watchDuration = watchDuration;
        this.userId = "default"; // Single user for now
    }

    // Getters and setters
    public String getMovieTitle() { return movieTitle; }
    public void setMovieTitle(String movieTitle) { this.movieTitle = movieTitle; }
    public LocalDateTime getWatchedAt() { return watchedAt; }
    public void setWatchedAt(LocalDateTime watchedAt) { this.watchedAt = watchedAt; }
    public int getWatchDuration() { return watchDuration; }
    public void setWatchDuration(int watchDuration) { this.watchDuration = watchDuration; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
}