package com.assignment.service_garageowner.config.kafka;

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
    private String emailNotificationTopic;
    private int productPublishTopicPartitionsCount;
    private String minInSyncReplica;
}
