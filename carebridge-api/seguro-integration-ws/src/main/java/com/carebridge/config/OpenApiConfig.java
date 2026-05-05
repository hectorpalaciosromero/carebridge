package com.carebridge.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("carebridge - Seguro Integration Gateway")
                        .version("1.0.0")
                        .description("""
                                Gateway ACL (Anti-Corruption Layer) que traduce peticiones REST/JSON 
                                a llamadas SOAP/XML contra el sistema legacy de la aseguradora.
                                
                                **Capas de protección:**
                                - Redis Cache (TTL 2h)
                                - Circuit Breaker (Resilience4j)
                                - Retry con backoff exponencial
                                - Fallback inteligente (PENDIENTE_VERIFICACION)
                                
                                **Contrato SOAP:** http://localhost:9091/ws/seguros.wsdl
                                """)
                        .contact(new Contact()
                                .name("carebridge Engineering")
                                .email("soporte@carebridge.com"))
                        .license(new License()
                                .name("MIT")
                                .url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server().url("http://localhost:8095").description("Gateway directo"),
                        new Server().url("http://localhost:8001").description("Via API Gateway")
                ));
    }
}
