package com.carebridge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class SeguroIntegrationApplication {

    public static void main(String[] args) {
        SpringApplication.run(SeguroIntegrationApplication.class, args);
    }
}
