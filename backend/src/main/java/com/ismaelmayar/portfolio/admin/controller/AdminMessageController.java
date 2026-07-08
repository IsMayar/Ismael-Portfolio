package com.ismaelmayar.portfolio.admin.controller;

import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import com.ismaelmayar.portfolio.contact.dto.ContactMessageResponse;
import com.ismaelmayar.portfolio.contact.service.ContactMessageService;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/messages")
public class AdminMessageController {

    private final ContactMessageService contactMessageService;

    public AdminMessageController(ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }

    @GetMapping
    public ApiResponse<List<ContactMessageResponse>> findAll() {
        return ApiResponse.success("Messages loaded.", contactMessageService.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<ContactMessageResponse> findById(@PathVariable Long id) {
        return ApiResponse.success("Message loaded.", contactMessageService.findById(id));
    }

    @PatchMapping("/{id}/read")
    public ApiResponse<ContactMessageResponse> markRead(@PathVariable Long id) {
        return ApiResponse.success("Message marked as read.", contactMessageService.markRead(id));
    }

    @PatchMapping("/{id}/unread")
    public ApiResponse<ContactMessageResponse> markUnread(@PathVariable Long id) {
        return ApiResponse.success("Message marked as unread.", contactMessageService.markUnread(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        contactMessageService.delete(id);
        return ApiResponse.success("Message deleted.", null);
    }
}
