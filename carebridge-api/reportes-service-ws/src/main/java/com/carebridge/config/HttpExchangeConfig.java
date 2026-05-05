package com.carebridge.config;

import com.carebridge.client.CitaClient;
import com.carebridge.client.MedicoClient;
import com.carebridge.client.PacienteClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.web.client.RestClient;
import org.springframework.web.service.invoker.HttpServiceProxyFactory;
import org.springframework.web.client.support.RestClientAdapter;

import java.net.http.HttpClient;
import java.time.Duration;
/**
 * Inter-Service HTTP Clients (LoadBalanced).
 * 
 * Proxies REST sincrónicos con resolución DNS interna vía Eureka.
 * Fija los timeouts globales (connect/read) para prevenir thread-blocking.
 */
@Configuration
public class HttpExchangeConfig {

    @Value("${app.http-client.connect-timeout-ms:2000}")
    private int connectTimeoutMs;

    @Value("${app.http-client.read-timeout-ms:4000}")
    private int readTimeoutMs;

    @Bean
    @LoadBalanced
    public RestClient.Builder loadBalancedRestClientBuilder() {
        HttpClient jdkClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofMillis(connectTimeoutMs))
                .build();
        JdkClientHttpRequestFactory factory = new JdkClientHttpRequestFactory(jdkClient);
        factory.setReadTimeout(Duration.ofMillis(readTimeoutMs));
        return RestClient.builder().requestFactory(factory);
    }

    @Bean
    public CitaClient citaClient(RestClient.Builder builder) {
        RestClient restClient = builder
                .baseUrl("http://cita-service-ws")
                .requestInterceptor((request, body, execution) -> {
                    request.getHeaders().set("X-Source-Service", "reportes-service-ws");
                    return execution.execute(request, body);
                })
                .build();
        return HttpServiceProxyFactory
                .builderFor(RestClientAdapter.create(restClient))
                .build()
                .createClient(CitaClient.class);
    }

    @Bean
    public MedicoClient medicoClient(RestClient.Builder builder) {
        RestClient restClient = builder
                .baseUrl("http://medico-service-ws")
                .requestInterceptor((request, body, execution) -> {
                    request.getHeaders().set("X-Source-Service", "reportes-service-ws");
                    return execution.execute(request, body);
                })
                .build();
        return HttpServiceProxyFactory
                .builderFor(RestClientAdapter.create(restClient))
                .build()
                .createClient(MedicoClient.class);
    }

    @Bean
    public PacienteClient pacienteClient(RestClient.Builder builder) {
        RestClient restClient = builder
                .baseUrl("http://paciente-service-ws")
                .requestInterceptor((request, body, execution) -> {
                    request.getHeaders().set("X-Source-Service", "reportes-service-ws");
                    return execution.execute(request, body);
                })
                .build();
        return HttpServiceProxyFactory
                .builderFor(RestClientAdapter.create(restClient))
                .build()
                .createClient(PacienteClient.class);
    }
}
