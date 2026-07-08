package com.ismaelmayar.portfolio.auth.controller;

import com.ismaelmayar.portfolio.auth.dto.LoginRequest;
import com.ismaelmayar.portfolio.auth.dto.LoginResponse;
import com.ismaelmayar.portfolio.auth.service.JwtService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import com.ismaelmayar.portfolio.user.dto.UserResponse;
import com.ismaelmayar.portfolio.user.service.PortfolioUserDetails;
import com.ismaelmayar.portfolio.user.service.UserAccountService;
import jakarta.validation.Valid;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserAccountService userAccountService;

    public AuthController(
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            UserAccountService userAccountService
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userAccountService = userAccountService;
    }

    @PostMapping("/login")
    public ApiResponse<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        PortfolioUserDetails userDetails = (PortfolioUserDetails) authentication.getPrincipal();
        String token = jwtService.generateToken(userDetails);
        UserResponse user = userAccountService.toResponse(userDetails);

        return ApiResponse.success("Logged in successfully.", new LoginResponse(token, "Bearer", user));
    }

    @GetMapping("/me")
    public ApiResponse<UserResponse> me(Authentication authentication) {
        PortfolioUserDetails userDetails = (PortfolioUserDetails) authentication.getPrincipal();
        return ApiResponse.success("Authenticated user loaded.", userAccountService.toResponse(userDetails));
    }
}
