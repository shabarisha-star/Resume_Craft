package com.resumecraft.backend.controller;

import com.resumecraft.backend.dto.UserResponse;
import com.resumecraft.backend.entity.User;
import com.resumecraft.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users")
        public org.springframework.data.domain.Page<UserResponse> getAllUsers(
                @RequestParam(defaultValue = "0") int page,
                @RequestParam(defaultValue = "5") int size,
                @RequestParam(defaultValue = "") String search,
                @RequestParam(defaultValue = "ALL") String role
        ) {
            return userRepository.findAll(
                    org.springframework.data.domain.PageRequest.of(page, size)
            ).map(user -> new UserResponse(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getRole()
            ));
        }

    @PutMapping("/users/{id}/role")
    public String updateUserRole(@PathVariable Long id, @RequestParam String role) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!role.equals("ADMIN") && !role.equals("USER")) {
            throw new RuntimeException("Invalid role");
        }

        user.setRole(role);
        userRepository.save(user);

        return "User role updated to " + role;
    }

    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        userRepository.delete(user);

        return "User deleted successfully";
    }
}