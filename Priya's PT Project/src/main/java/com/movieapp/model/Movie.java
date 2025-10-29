package com.movieapp.model;

public class Movie {
    private String title;
    private String imageUrl;
    private String platform;
    private String genre;
    private double rating;
    private int year;
    private String mood;
    private String trailerUrl;

    public Movie() {}

    public Movie(String title, String imageUrl, String platform, String genre, double rating, int year, String mood) {
        this.title = title;
        this.imageUrl = imageUrl;
        this.platform = platform;
        this.genre = genre;
        this.rating = rating;
        this.year = year;
        this.mood = mood;
    }

    public Movie(String title, String imageUrl, String platform, String genre, double rating, int year, String mood, String trailerUrl) {
        this.title = title;
        this.imageUrl = imageUrl;
        this.platform = platform;
        this.genre = genre;
        this.rating = rating;
        this.year = year;
        this.mood = mood;
        this.trailerUrl = trailerUrl;
    }

    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }

    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }

    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }

    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }

    public String getMood() { return mood; }
    public void setMood(String mood) { this.mood = mood; }

    public String getTrailerUrl() { return trailerUrl; }
    public void setTrailerUrl(String trailerUrl) { this.trailerUrl = trailerUrl; }
}