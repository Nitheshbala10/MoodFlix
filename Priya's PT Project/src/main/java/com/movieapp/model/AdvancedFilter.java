package com.movieapp.model;

public class AdvancedFilter {
    private String title;
    private String genre;
    private String platform;
    private Double minRating;
    private Double maxRating;
    private Integer minYear;
    private Integer maxYear;
    private String mood;

    // Constructors, getters, and setters
    public AdvancedFilter() {}

    // Add getters and setters for all fields
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }
    public Double getMinRating() { return minRating; }
    public void setMinRating(Double minRating) { this.minRating = minRating; }
    public Double getMaxRating() { return maxRating; }
    public void setMaxRating(Double maxRating) { this.maxRating = maxRating; }
    public Integer getMinYear() { return minYear; }
    public void setMinYear(Integer minYear) { this.minYear = minYear; }
    public Integer getMaxYear() { return maxYear; }
    public void setMaxYear(Integer maxYear) { this.maxYear = maxYear; }
    public String getMood() { return mood; }
    public void setMood(String mood) { this.mood = mood; }
}