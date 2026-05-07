import type { I_vConcurso } from "../interface/I_vConcurso.js";

export default class Cl_vConcurso implements I_vConcurso {
  lblPuntajeMayor: HTMLElement;
  lblAspiranteMayor: HTMLElement;
  lblSubTotal: HTMLElement;
  lblPromedioSubtotales: HTMLElement;
  lblPromedioEdades: HTMLElement;
  lblListado: HTMLElement | null;
  btNuevoAspirante: HTMLButtonElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("concurso");
    this.btNuevoAspirante = document.getElementById(
      "concurso_btNuevoAspirante",
    ) as HTMLButtonElement;
    this.lblPuntajeMayor = document.getElementById(
      "concurso_lblPuntajeMayor",
    ) as HTMLElement;
    this.lblAspiranteMayor = document.getElementById(
      "concurso_lblAspiranteMayor",
    ) as HTMLElement;
    this.lblSubTotal = document.getElementById(
      "concurso_lblSubTotal",
    ) as HTMLElement;
    this.lblPromedioSubtotales = document.getElementById(
      "concurso_lblPromedioSubtotales",
    ) as HTMLElement;
    this.lblPromedioEdades = document.getElementById(
      "concurso_lblPromedioEdades",
    ) as HTMLElement;
    this.lblListado = document.getElementById("concurso_lblListado") as HTMLElement | null;
  }

    escribirEnLista(nombre: string, apellido: string, cedula: number, edadAnios: number, pIA: number, pPrep: number, pDiplomas: number, pEdad: number, pTotal: number) {
        if (this.lblListado) {
            // Se usa += para ir acumulando los registros en el HTML
            this.lblListado.innerHTML += `
                <div class="border-bottom py-2">
                    <strong>${nombre} ${apellido}</strong> | 
                    cedula: ${cedula}|
                    Edad: ${edadAnios}| Puntos Indice: ${pIA} | Puntos Preparación: ${pPrep} | Puntos Diplomas: ${pDiplomas} | Puntos Edad:(${pEdad} pts) | 
                    Total: ${pTotal}
                </div>
            `;
        }}

  onNuevoAspirante(callback: () => void): void {
    this.btNuevoAspirante.onclick = callback;
  }
  reportar({ ganador, nombreMayor, subTotal, promedioSubtotales, promedioEdades }: { ganador: number; nombreMayor: string; subTotal: number; promedioSubtotales: number; promedioEdades: number }): void {
    this.lblPuntajeMayor.innerHTML = `${ganador}`;
    this.lblAspiranteMayor.innerHTML = `${nombreMayor}`;
    this.lblSubTotal.innerHTML = `${subTotal}`;
    this.lblPromedioSubtotales.innerHTML = `${promedioSubtotales.toFixed(2)}`;
    this.lblPromedioEdades.innerHTML = `${promedioEdades.toFixed(2)}`;
  }
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}