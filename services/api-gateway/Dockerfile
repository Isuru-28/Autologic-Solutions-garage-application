FROM openjdk:23-jdk

WORKDIR /app

COPY ./services/api-gateway/build/libs/api-gateway-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9094 8765

ENTRYPOINT ["java", "-jar", "app.jar"]