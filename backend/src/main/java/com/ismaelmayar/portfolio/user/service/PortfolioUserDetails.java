package com.ismaelmayar.portfolio.user.service;

import com.ismaelmayar.portfolio.user.entity.UserAccount;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class PortfolioUserDetails implements UserDetails {

    private final UserAccount userAccount;

    public PortfolioUserDetails(UserAccount userAccount) {
        this.userAccount = userAccount;
    }

    public Long getId() {
        return userAccount.getId();
    }

    public String getName() {
        return userAccount.getName();
    }

    public String getEmail() {
        return userAccount.getEmail();
    }

    public String getRole() {
        return userAccount.getRole().name();
    }

    public UserAccount getUserAccount() {
        return userAccount;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + userAccount.getRole().name()));
    }

    @Override
    public String getPassword() {
        return userAccount.getPasswordHash();
    }

    @Override
    public String getUsername() {
        return userAccount.getEmail();
    }
}
