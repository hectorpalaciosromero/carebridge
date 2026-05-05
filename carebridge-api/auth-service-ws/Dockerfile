FROM maven:3.9.14-eclipse-temurin-25 AS build
WORKDIR /workspace

COPY . .

RUN --mount=type=cache,target=/root/.m2 mvn -pl auth-service-ws -am clean package -DskipTests

FROM eclipse-temurin:17-jre
RUN apt-get update && apt-get install -y wget && \
    addgroup --system appgroup && adduser --system --ingroup appgroup appuser

WORKDIR /app

COPY --chown=appuser:appgroup --from=build /workspace/auth-service-ws/target/*.jar auth-service.jar

USER appuser

EXPOSE 8083

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-Djava.security.egd=file:/dev/./urandom", "-jar", "auth-service.jar"]
