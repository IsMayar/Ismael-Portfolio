package com.ismaelmayar.portfolio.user.service;

import com.ismaelmayar.portfolio.user.dto.UserResponse;
import com.ismaelmayar.portfolio.user.entity.UserAccount;
import com.ismaelmayar.portfolio.user.repository.UserAccountRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserAccountService implements UserDetailsService {

    private final UserAccountRepository userAccountRepository;

    public UserAccountService(UserAccountRepository userAccountRepository) {
        this.userAccountRepository = userAccountRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        UserAccount userAccount = userAccountRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found."));
        return new PortfolioUserDetails(userAccount);
    }

    public UserResponse toResponse(UserAccount userAccount) {
        return new UserResponse(
                userAccount.getId(),
                userAccount.getName(),
                userAccount.getEmail(),
                userAccount.getRole(),
                userAccount.getCreatedAt()
        );
    }

    public UserResponse toResponse(PortfolioUserDetails userDetails) {
        return toResponse(userDetails.getUserAccount());
    }
}
