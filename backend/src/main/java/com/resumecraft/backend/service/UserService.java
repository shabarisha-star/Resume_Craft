package com.resumecraft.backend.service;

import com.resumecraft.backend.dto.LoginRequest;
import com.resumecraft.backend.dto.RegisterRequest;
import com.resumecraft.backend.entity.User;
import com.resumecraft.backend.repository.UserRepository;
import com.resumecraft.backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public String register(RegisterRequest request) {

       if (userRepository.findByEmail(request.getEmail()).isPresent()) {
          throw new RuntimeException("Email already exists");
    }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());

     
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        userRepository.save(user);

        return "User registered successfully";
    }


    public String login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid password");
    }

   
      return jwtUtil.generateToken(user.getEmail(), user.getRole());
    }
}