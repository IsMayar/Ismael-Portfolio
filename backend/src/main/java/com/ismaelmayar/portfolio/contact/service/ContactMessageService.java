package com.ismaelmayar.portfolio.contact.service;

import com.ismaelmayar.portfolio.contact.dto.ContactMessageRequest;
import com.ismaelmayar.portfolio.contact.dto.ContactMessageResponse;
import com.ismaelmayar.portfolio.contact.entity.ContactMessage;
import com.ismaelmayar.portfolio.contact.repository.ContactMessageRepository;
import com.ismaelmayar.portfolio.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ContactMessageService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactMessageService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Transactional
    public ContactMessageResponse create(ContactMessageRequest request) {
        ContactMessage contactMessage = new ContactMessage(
                request.name().trim(),
                request.email().trim().toLowerCase(),
                request.subject().trim(),
                request.message().trim()
        );

        ContactMessage savedMessage = contactMessageRepository.save(contactMessage);
        return toResponse(savedMessage);
    }

    @Transactional(readOnly = true)
    public List<ContactMessageResponse> findAll() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ContactMessageResponse findById(Long id) {
        return toResponse(getMessage(id));
    }

    @Transactional
    public ContactMessageResponse markRead(Long id) {
        ContactMessage contactMessage = getMessage(id);
        contactMessage.markRead();
        return toResponse(contactMessage);
    }

    @Transactional
    public ContactMessageResponse markUnread(Long id) {
        ContactMessage contactMessage = getMessage(id);
        contactMessage.markUnread();
        return toResponse(contactMessage);
    }

    @Transactional
    public void delete(Long id) {
        ContactMessage contactMessage = getMessage(id);
        contactMessageRepository.delete(contactMessage);
    }

    private ContactMessage getMessage(Long id) {
        return contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact message not found."));
    }

    private ContactMessageResponse toResponse(ContactMessage contactMessage) {
        return new ContactMessageResponse(
                contactMessage.getId(),
                contactMessage.getName(),
                contactMessage.getEmail(),
                contactMessage.getSubject(),
                contactMessage.getMessage(),
                contactMessage.isRead(),
                contactMessage.getCreatedAt()
        );
    }
}
