package com.assignment.service_mailsender.service;

public interface EmailSenderService {
    void sendMail(String to, String subject, String body);
}
