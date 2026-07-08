package com.ismaelmayar.portfolio.contact.controller;

import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import com.ismaelmayar.portfolio.contact.dto.ContactMessageRequest;
import com.ismaelmayar.portfolio.contact.dto.ContactMessageResponse;
import com.ismaelmayar.portfolio.contact.service.ContactMessageService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
public class ContactMessageController {

    private final ContactMessageService contactMessageService;

    public ContactMessageController(ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ContactMessageResponse>> create(@Valid @RequestBody ContactMessageRequest request) {
        ContactMessageResponse response = contactMessageService.create(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Contact message saved successfully.", response));
    }

    @GetMapping
    public ApiResponse<List<ContactMessageResponse>> findAll() {
        return ApiResponse.success(
                "Admin endpoint is unprotected for now. Protect it before using in production.",
                contactMessageService.findAll()
        );
    }
}
