FROM openjdk:23-jdk

WORKDIR /app

COPY ./services/service-vehicleowner/build/libs/service-vehicleowner-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9091 8081

ENTRYPOINT ["java", "-jar", "app.jar"]