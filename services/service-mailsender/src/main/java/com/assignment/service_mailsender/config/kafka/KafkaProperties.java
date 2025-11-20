package com.assignment.service_mailsender.config.kafka;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "kafka")
public class KafkaProperties {

    private String bootstrapAddress;
    private String groupId;
    private int replicationFactor;
    private String productConsumerTopic;
    private String minInSyncReplica;
    private String emailNotificationTopic;
}

