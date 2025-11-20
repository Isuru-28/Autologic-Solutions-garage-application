package com.assignment.service_mailsender.consumer;

import com.assignment.service_mailsender.model.Email;
import com.assignment.service_mailsender.service.EmailSenderService;
import com.assignment.service_mailsender.util.EmailTemplateBuilder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    private static final Logger logger = LoggerFactory.getLogger(KafkaConsumerService.class);

    @Autowired
    private EmailSenderService emailSenderService;

    @KafkaListener(topics = "${kafka.emailNotificationTopic}", groupId = "${kafka.groupId}", containerFactory = "kafkaListenerContainerFactory")
    public void consumeEmail(Email email) {
        try {
            logger.info("Received Email: {}", email);

            Email compiledEmail = EmailTemplateBuilder.compileEmail(email.getTo(), email.getSubject(), email.getBody());
            emailSenderService.sendMail(compiledEmail.getTo(), compiledEmail.getSubject(), compiledEmail.getBody());
        } catch (Exception e) {
            logger.error("Error while consuming and processing email: {}", email, e);
        }
    }
}