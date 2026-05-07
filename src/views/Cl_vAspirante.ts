import type { I_vAspirante } from "../interface/I_vAspirante.js";

export default class Cl_vAspirante implements I_vAspirante {
  inNombre: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  inCedula: HTMLInputElement;
  inpuntosIA: HTMLInputElement;
  inpuntosPrep: HTMLInputElement;
  inPuntosDiplomas: HTMLInputElement;
  inApellido: HTMLInputElement;
  inSexo: HTMLInputElement;
  infechaNac: HTMLInputElement;
  constructor() {
    this.vista = document.getElementById("aspirante") as HTMLElement;
    this.inNombre = document.getElementById(
      "aspirante_inNombre",
    ) as HTMLInputElement;
    this.inApellido = document.getElementById(
      "aspirante_inApellido",
    ) as HTMLInputElement;
    this.inCedula = document.getElementById(
      "aspirante_inCedula",
    ) as HTMLInputElement;
    this.inSexo = document.getElementById(
      "aspirante_inSexo",
    ) as HTMLInputElement;
    this.infechaNac = document.getElementById(
      "aspirante_infechaNac",
    ) as HTMLInputElement;
    this.inpuntosIA = document.getElementById(
      "aspirante_inpuntosIA",
    ) as HTMLInputElement;
    this.inpuntosPrep = document.getElementById(
      "aspirante_inpuntosPrep",
    ) as HTMLInputElement;
    this.inPuntosDiplomas = document.getElementById(
      "aspirante_inPuntosDiplomas",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "aspirante_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "aspirante_btAceptar",
    ) as HTMLButtonElement;
  }
  get apellido(): string {
    return this.inApellido ? this.inApellido.value.trim() : "";
  }
  get sexo(): string {
    return this.inSexo ? this.inSexo.value.trim() : "";
  }
  get fechaNac(): Date | null {
    const value = this.infechaNac ? this.infechaNac.value.trim() : "";
    return value ? new Date(value) : null;
  }
  get nombre(): string {
    return this.inNombre.value.trim();
  }
  get cedula(): number {
    return this.inCedula ? +this.inCedula.value : 0;
  }
  get puntosIA(): number {
    return this.inpuntosIA ? +this.inpuntosIA.value : 0;
  }
  get puntosPrep(): number {
    return this.inpuntosPrep ? +this.inpuntosPrep.value : 0;
  }
  get puntosDiplomas(): number {
    return this.inPuntosDiplomas ? +this.inPuntosDiplomas.value : 0;
  }
  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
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

