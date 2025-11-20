FROM openjdk:23-jdk

WORKDIR /app

COPY ./services/service-mailsender/build/libs/service-mailsender-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9092 8083

ENTRYPOINT ["java", "-jar", "app.jar"]