

// Nuevo código adaptado para Bootstrap view de Aspirante
import type { I_vAspirante } from "../interface/I_vAspirante.js";
declare var bootstrap: any;

export default class Cl_vAspiranteBootStrap implements I_vAspirante {
    private inNombre: HTMLInputElement;
    private inApellido: HTMLInputElement;
    private inCedula: HTMLInputElement;
    private inSexo: HTMLInputElement;
    private infechaNac: HTMLInputElement;
    private inpuntosIA: HTMLInputElement;
    private inpuntosPrep: HTMLInputElement;
    private inPuntosDiplomas: HTMLInputElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private modal: any;

    constructor() {
        this.inNombre = document.getElementById(
            "aspirante_inNombre"
        ) as HTMLInputElement;
        this.inApellido = document.getElementById(
            "aspirante_inApellido"
        ) as HTMLInputElement;
        this.inCedula = document.getElementById(
            "aspirante_inCedula"
        ) as HTMLInputElement;
        this.inSexo = document.getElementById(
            "aspirante_inSexo"
        ) as HTMLInputElement;
        this.infechaNac = document.getElementById(
            "aspirante_infechaNac"
        ) as HTMLInputElement;
        this.inpuntosIA = document.getElementById(
            "aspirante_inpuntosIA"
        ) as HTMLInputElement;
        this.inpuntosPrep = document.getElementById(
            "aspirante_inpuntosPrep"
        ) as HTMLInputElement;
        this.inPuntosDiplomas = document.getElementById(
            "aspirante_inPuntosDiplomas"
        ) as HTMLInputElement;
        this.btAceptar = document.getElementById(
            "aspirante_btAceptar"
        ) as HTMLButtonElement;
        this.btCancelar = document.getElementById(
            "aspirante_btCancelar"
        ) as HTMLButtonElement;
        const elementoModal = document.getElementById(
            "aspirante"
        );
        this.modal = new bootstrap.Modal(elementoModal);
    }

    get nombre(): string {
        return this.inNombre.value.trim();
    }
    get apellido(): string {
        return this.inApellido.value.trim();
    }
    get cedula(): number {
        return +this.inCedula.value;
    }
    get sexo(): string {
        return this.inSexo.value.trim();
    }
    get fechaNac(): Date | null {
        const value = this.infechaNac.value.trim();
        return value ? new Date(value) : null;
    }
    get puntosIA(): number {
        return +this.inpuntosIA.value;
    }
    get puntosPrep(): number {
        return +this.inpuntosPrep.value;
    }
    get puntosDiplomas(): number {
        return +this.inPuntosDiplomas.value;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }
    mostrar(): void {
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "";
        this.inSexo.value = "";
        this.infechaNac.value = "";
        this.inpuntosIA.value = "";
        this.inpuntosPrep.value = "";
        this.inPuntosDiplomas.value = "";
        this.modal.show();
    }
    ocultar(): void {
        this.modal.hide();
    }
}