package com.assignment.service_garageowner.producer;

import com.assignment.service_garageowner.config.kafka.KafkaProperties;
import com.assignment.service_garageowner.model.Email;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Component;

import java.util.concurrent.CompletableFuture;

@Component
@Slf4j
public class KafkaProducerService {

    @Autowired
    private KafkaTemplate<String, Object> kafkaTemplate;

    @Autowired
    private KafkaProperties kafkaProperties;

    public void sendBookingStatus(String to, String subject, String body) {
        Email email = new Email(to, subject, body);
        sendMessage(email);
    }

    private void sendMessage(Email email) {
        CompletableFuture<SendResult<String, Object>> future = kafkaTemplate.send(kafkaProperties.getEmailNotificationTopic(), email);
        future.whenComplete((result, ex) -> {
            if (ex == null) {
                log.info("Sent message=[{}] with offset=[{}]", email, result.getRecordMetadata().offset());
            } else {
                log.error("Unable to send message=[{}] due to : {}", email, ex.getMessage());
            }
        });
    }
}