FROM openjdk:23-jdk

WORKDIR /app

COPY ./services/service-garageowner/build/libs/service-garageowner-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9090 8080

ENTRYPOINT ["java", "-jar", "app.jar"]