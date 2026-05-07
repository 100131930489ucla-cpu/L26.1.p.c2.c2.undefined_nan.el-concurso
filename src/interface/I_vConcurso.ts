export interface I_vConcurso {
  onNuevoAspirante(callback: () => void): void;
  reportar({ ganador, nombreMayor, subTotal, promedioSubtotales, promedioEdades }: { ganador: number; nombreMayor: string; subTotal: number; promedioSubtotales: number; promedioEdades: number }): void;
  escribirEnLista(nombre: string, apellido: string, cedula: number, edadAnios: number, pIA: number, pPrep: number, pDiplomas: number, pEdad: number, pTotal: number): void;
  mostrar(): void;
}