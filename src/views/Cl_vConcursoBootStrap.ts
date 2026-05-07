
import type { I_vConcurso } from "../interface/I_vConcurso.js";

export default class Cl_vConcursoBootStrap implements I_vConcurso {
    private btNuevoAspirante: HTMLButtonElement;
    private lblPuntajeMayor: HTMLElement;
    private lblAspiranteMayor: HTMLElement;
    private lblSubTotal: HTMLElement;
    private lblPromedioSubtotales: HTMLElement;
    private lblPromedioEdades: HTMLElement;
    private lblListado: HTMLElement | null;
    private vista: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("concurso");
        this.btNuevoAspirante = document.getElementById(
            "concurso_btNuevoAspirante"
        ) as HTMLButtonElement;
        this.lblPuntajeMayor = document.getElementById(
            "concurso_lblPuntajeMayor"
        ) as HTMLElement;
        this.lblAspiranteMayor = document.getElementById(
            "concurso_lblAspiranteMayor"
        ) as HTMLElement;
        this.lblSubTotal = document.getElementById(
            "concurso_lblSubTotal"
        ) as HTMLElement;
        this.lblPromedioSubtotales = document.getElementById(
            "concurso_lblPromedioSubtotales"
        ) as HTMLElement;
        this.lblPromedioEdades = document.getElementById(
            "concurso_lblPromedioEdades"
        ) as HTMLElement;
        this.lblListado = document.getElementById("concurso_lblListado") as HTMLElement | null;
    }

    onNuevoAspirante(callback: () => void): void {
        this.btNuevoAspirante.onclick = callback;
    }

    escribirEnLista(nombre: string, apellido: string, cedula: number, edadAnios: number, pIA: number, pPrep: number, pDiplomas: number, pEdad: number, pTotal: number) {
    if (this.lblListado) {
        // Usamos += para que cada nuevo aspirante se pegue al final de la lista
        this.lblListado.innerHTML += `
            <div class="border-bottom py-2 d-flex justify-content-between align-items-center">
                <div>
                    <strong>${nombre} ${apellido}</strong>
                    <div class="text-muted" style="font-size: 0.85em">
                        Cédula: ${cedula} | Edad: ${edadAnios} años | Puntos Indice: ${pIA} | Puntos Preparación: ${pPrep} | Puntos Diplomas: ${pDiplomas} | Puntos Edad: ${pEdad}
                    </div>
                </div>
                <div class="text-end">
                    <span class="badge bg-success">Total: ${pTotal.toFixed(2)} pts</span>
                </div>
            </div>
        `;
    }
}

    reportar({ ganador, nombreMayor, subTotal, promedioSubtotales, promedioEdades }: { ganador: number; nombreMayor: string ; subTotal: number; promedioSubtotales: number; promedioEdades: number }): void {
        this.lblPuntajeMayor.innerHTML = `${ganador}`;
        this.lblAspiranteMayor.innerHTML = `${nombreMayor}`;
        this.lblSubTotal.innerHTML = `${subTotal}`;
        this.lblPromedioSubtotales.innerHTML = `${promedioSubtotales.toFixed(2)}`;
        this.lblPromedioEdades.innerHTML = `${promedioEdades.toFixed(2)}`;
    }

    mostrar(): void {
        if (this.vista === null) return;
        this.vista.style.display = "block";
    }

    ocultar(): void {
        if (this.vista === null) return;
        this.vista.style.display = "none";
    }
}