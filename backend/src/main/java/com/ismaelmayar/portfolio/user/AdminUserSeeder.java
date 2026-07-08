package com.ismaelmayar.portfolio.user;

import com.ismaelmayar.portfolio.user.entity.UserAccount;
import com.ismaelmayar.portfolio.user.entity.UserRole;
import com.ismaelmayar.portfolio.user.repository.UserAccountRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminUserSeeder implements CommandLineRunner {

    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;
    private final String adminName;
    private final String adminEmail;
    private final String adminPassword;

    public AdminUserSeeder(
            UserAccountRepository userAccountRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.name}") String adminName,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword
    ) {
        this.userAccountRepository = userAccountRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminName = adminName;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) {
        if (userAccountRepository.existsByRole(UserRole.ADMIN)) {
            return;
        }

        UserAccount admin = new UserAccount(
                adminName,
                adminEmail.toLowerCase(),
                passwordEncoder.encode(adminPassword),
                UserRole.ADMIN
        );

        userAccountRepository.save(admin);
    }
}
