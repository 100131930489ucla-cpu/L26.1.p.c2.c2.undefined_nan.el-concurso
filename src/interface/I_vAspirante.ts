export interface I_vAspirante {
  get nombre(): string;
  get apellido(): string;
  get cedula(): number;
  get sexo(): string;
  get fechaNac(): Date | null;
  get puntosIA(): number;
  get puntosPrep(): number;
  get puntosDiplomas(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}