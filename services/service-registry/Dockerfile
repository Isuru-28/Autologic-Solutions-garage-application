FROM openjdk:23-jdk

WORKDIR /app

COPY ./services/service-registry/build/libs/service-registry-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9093 8761

ENTRYPOINT ["java", "-jar", "app.jar"]