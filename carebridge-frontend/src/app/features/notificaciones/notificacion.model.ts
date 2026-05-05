
/**
 * Payload crudo (raw) enviado al API Gateway.
 * NOTA ARQUITECTÓNICA: 'tipo' se mantiene como string (no Enum) en TypeScript
 * para evitar acoplamiento estricto y permitir escalabilidad si el backend
 * añade nuevos canales (SMS, WHATSAPP) dinámicamente.
 */
export interface NotificacionRequest {
    destinatario: string;
    mensaje: string;
    tipo: string;
}

export interface NotificacionLocal {
    id: string;
    destinatario: string;
    mensaje: string;
    tipo: string;
    fecha: string;
    estado: 'ENVIADA' | 'ERROR';
}
