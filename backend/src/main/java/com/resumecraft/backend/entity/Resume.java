package com.resumecraft.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // BASIC DETAILS
    private String fullName;
    private String email;
    private String phone;
    private String location;

    // CONTENT SECTIONS
    @Column(length = 1000)
    private String summary;

    @Column(length = 1000)
    private String education;

    @Column(length = 1000)
    private String skills;

    @Column(length = 1500)
    private String experience;

    @Column(length = 1500)
    private String projects;

    // TEMPLATE TYPE (modern / professional / minimal)
    private String template;

    // RELATION WITH USER
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}