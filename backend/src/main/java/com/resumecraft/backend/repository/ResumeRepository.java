package com.resumecraft.backend.repository;

import com.resumecraft.backend.entity.Resume;
import com.resumecraft.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResumeRepository extends JpaRepository<Resume, Long> {

    List<Resume> findByUser(User user);
}