export interface SignupPacienteRequest {

    username: string;
    email: string;
    password: string;


    nombre?: string;
    apellido?: string;
    numeroIdentificacion?: string;
    fechaNacimiento?: string;
    telefono?: string;
    direccion?: string;
}
