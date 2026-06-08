package com.resumecraft.backend.controller;

import com.resumecraft.backend.dto.ResumeRequest;
import com.resumecraft.backend.dto.ResumeResponse;
import com.resumecraft.backend.service.ResumeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/resume")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    // ✅ SAVE RESUME
    @PostMapping
    public ResumeResponse saveResume(@RequestBody ResumeRequest request,
                                     Authentication authentication) {

        String email = authentication.getName(); // from JWT

        return resumeService.saveResume(request, email);
    }

    // ✅ GET MY RESUMES
    @GetMapping
    public List<ResumeResponse> getMyResumes(Authentication authentication) {

        String email = authentication.getName();

        return resumeService.getMyResumes(email);
    }

    @GetMapping("/{id}")
        public ResumeResponse getResumeById(@PathVariable Long id) {
            return resumeService.getResumeById(id);
        }

        @DeleteMapping("/{id}")
        public String deleteResume(
                @PathVariable Long id,
                Authentication authentication
        ) {
            return resumeService.deleteResume(id, authentication.getName());
        }
}