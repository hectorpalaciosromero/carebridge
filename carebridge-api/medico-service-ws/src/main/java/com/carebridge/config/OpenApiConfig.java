package com.carebridge.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("carebridge - Médico Service")
                        .version("1.0.0")
                        .description("Microservicio de gestión de médicos - registro, horarios de atención, especialidades y credenciales.")
                        .contact(new Contact().name("carebridge Engineering")));
    }
}
