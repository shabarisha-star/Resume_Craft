package com.resumecraft.backend.service;

import com.resumecraft.backend.dto.ResumeRequest;
import com.resumecraft.backend.dto.ResumeResponse;
import com.resumecraft.backend.entity.Resume;
import com.resumecraft.backend.entity.User;
import com.resumecraft.backend.repository.ResumeRepository;
import com.resumecraft.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private UserRepository userRepository;

    public ResumeResponse saveResume(ResumeRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Resume resume;

        if (request.getId() != null) {
            resume = resumeRepository.findById(request.getId())
                    .orElseThrow(() -> new RuntimeException("Resume not found"));

            // security check: user can update only own resume
            if (!resume.getUser().getEmail().equals(email)) {
                throw new RuntimeException("You cannot update this resume");
            }

        } else {
            resume = new Resume();
            resume.setUser(user);
        }

        resume.setFullName(request.getFullName());
        resume.setEmail(request.getEmail());
        resume.setPhone(request.getPhone());
        resume.setLocation(request.getLocation());
        resume.setSummary(request.getSummary());
        resume.setEducation(request.getEducation());
        resume.setSkills(request.getSkills());
        resume.setExperience(request.getExperience());
        resume.setProjects(request.getProjects());
        resume.setTemplate(request.getTemplate());

        Resume savedResume = resumeRepository.save(resume);

        return mapToResponse(savedResume);
    }

    public List<ResumeResponse> getMyResumes(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return resumeRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public ResumeResponse getResumeById(Long id) {

        Resume resume = resumeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found"));

        return mapToResponse(resume);
    }

    private ResumeResponse mapToResponse(Resume resume) {
        return new ResumeResponse(
                resume.getId(),
                resume.getFullName(),
                resume.getEmail(),
                resume.getPhone(),
                resume.getLocation(),
                resume.getSummary(),
                resume.getEducation(),
                resume.getSkills(),
                resume.getExperience(),
                resume.getProjects(),
                resume.getTemplate()
        );
    }

    public String deleteResume(Long id, String email) {
    Resume resume = resumeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Resume not found"));

    if (!resume.getUser().getEmail().equals(email)) {
        throw new RuntimeException("You cannot delete this resume");
    }

    resumeRepository.delete(resume);

    return "Resume deleted successfully";
}
}