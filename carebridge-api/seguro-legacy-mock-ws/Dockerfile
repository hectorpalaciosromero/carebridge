FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /workspace

COPY . .

RUN --mount=type=cache,target=/root/.m2 mvn -pl seguro-legacy-mock-ws -am clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

COPY --chown=appuser:appgroup --from=build /workspace/seguro-legacy-mock-ws/target/*.jar seguro-legacy-mock.jar

USER appuser

EXPOSE 9090

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-Djava.security.egd=file:/dev/./urandom", "-jar", "seguro-legacy-mock.jar"]
