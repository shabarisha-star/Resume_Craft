package com.resumecraft.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ResumeResponse {

    private Long id;

    private String fullName;
    private String email;
    private String phone;
    private String location;

    private String summary;
    private String education;
    private String skills;
    private String experience;
    private String projects;

    private String template;
}