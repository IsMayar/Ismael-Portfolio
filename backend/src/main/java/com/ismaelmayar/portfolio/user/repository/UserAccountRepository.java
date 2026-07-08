package com.ismaelmayar.portfolio.user.repository;

import com.ismaelmayar.portfolio.user.entity.UserAccount;
import com.ismaelmayar.portfolio.user.entity.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserAccountRepository extends JpaRepository<UserAccount, Long> {

    Optional<UserAccount> findByEmailIgnoreCase(String email);

    boolean existsByRole(UserRole role);
}
