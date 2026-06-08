package com.resumecraft.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    // 🔓 Public API (no token required)
    @GetMapping("/public")
    public String publicApi() {
        return "Public API working ✅";
    }

    // 🔒 Protected API (requires JWT token)
    @GetMapping("/secure")
    public String secureApi() {
        return "You are authenticated ✅";
    }

    // 🧪 Debug API
    @GetMapping("/test")
    public String testApi() {
        return "Backend is running 🔥";
    }
}