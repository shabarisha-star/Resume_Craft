package com.resumecraft.backend.config;

import com.resumecraft.backend.entity.User;
import com.resumecraft.backend.repository.UserRepository;
import com.resumecraft.backend.security.JwtFilter;
import com.resumecraft.backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
            .cors(cors -> {})
            .csrf(csrf -> csrf.disable())
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/auth/**",
                    "/oauth2/**",
                    "/login/oauth2/**"
                ).permitAll()

                .requestMatchers("/admin/**").hasRole("ADMIN")

                .anyRequest().authenticated()
            )
            .oauth2Login(oauth -> oauth
                .successHandler((request, response, authentication) -> {

                    OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();

                    String email = oauthUser.getAttribute("email");
                    String name = oauthUser.getAttribute("name");

                    User user = userRepository.findByEmail(email).orElse(null);

                    if (user == null) {
                        user = new User();
                        user.setName(name);
                        user.setEmail(email);
                        user.setPassword(passwordEncoder().encode("GOOGLE_USER"));
                        user.setRole("USER");
                        userRepository.save(user);
                    }

                    String token = jwtUtil.generateToken(email, user.getRole());

                    response.sendRedirect(
                        "http://localhost:5173/oauth-success?token=" + token
                    );
                })
            );

        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}