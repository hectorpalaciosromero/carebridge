package com.carebridge.exception;

public class ServiceNotFoundException extends RuntimeException {

    private final String service;
    private final Long resourceId;

    public ServiceNotFoundException(String service, Long resourceId) {
        super("Recurso no encontrado en " + service + " con id=" + resourceId);
        this.service = service;
        this.resourceId = resourceId;
    }

    public ServiceNotFoundException(String service, String message) {
        super("[" + service + "] " + message);
        this.service = service;
        this.resourceId = null;
    }

    public String getService() { return service; }
    public Long getResourceId() { return resourceId; }
}
