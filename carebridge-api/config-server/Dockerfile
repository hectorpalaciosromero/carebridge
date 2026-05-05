FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /workspace

COPY . .

RUN --mount=type=cache,target=/root/.m2 mvn -pl config-server -am clean package -DskipTests

FROM eclipse-temurin:17-jre
RUN apt-get update && apt-get install -y wget && \
    addgroup --system appgroup && adduser --system --ingroup appgroup appuser

WORKDIR /app

COPY --chown=appuser:appgroup --from=build /workspace/config-server/target/*.jar config-server.jar
RUN mkdir /app/config-repo && chown appuser:appgroup /app/config-repo
COPY --chown=appuser:appgroup --from=build /workspace/config-server/config-repo/ ./config-repo/
RUN chmod -R 755 /app/config-repo

USER appuser

EXPOSE 8888

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-Djava.security.egd=file:/dev/./urandom", "-jar", "config-server.jar"]
