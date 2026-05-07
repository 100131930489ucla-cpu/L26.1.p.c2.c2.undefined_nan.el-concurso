export default class Cl_vAspirante {
    inNombre;
    btCancelar;
    btAceptar;
    vista;
    inCedula;
    inpuntosIA;
    inpuntosPrep;
    inPuntosDiplomas;
    inApellido;
    inSexo;
    infechaNac;
    constructor() {
        this.vista = document.getElementById("aspirante");
        this.inNombre = document.getElementById("aspirante_inNombre");
        this.inApellido = document.getElementById("aspirante_inApellido");
        this.inCedula = document.getElementById("aspirante_inCedula");
        this.inSexo = document.getElementById("aspirante_inSexo");
        this.infechaNac = document.getElementById("aspirante_infechaNac");
        this.inpuntosIA = document.getElementById("aspirante_inpuntosIA");
        this.inpuntosPrep = document.getElementById("aspirante_inpuntosPrep");
        this.inPuntosDiplomas = document.getElementById("aspirante_inPuntosDiplomas");
        this.btCancelar = document.getElementById("aspirante_btCancelar");
        this.btAceptar = document.getElementById("aspirante_btAceptar");
    }
    get apellido() {
        return this.inApellido ? this.inApellido.value.trim() : "";
    }
    get sexo() {
        return this.inSexo ? this.inSexo.value.trim() : "";
    }
    get fechaNac() {
        const value = this.infechaNac ? this.infechaNac.value.trim() : "";
        return value ? new Date(value) : null;
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get cedula() {
        return this.inCedula ? +this.inCedula.value : 0;
    }
    get puntosIA() {
        return this.inpuntosIA ? +this.inpuntosIA.value : 0;
    }
    get puntosPrep() {
        return this.inpuntosPrep ? +this.inpuntosPrep.value : 0;
    }
    get puntosDiplomas() {
        return this.inPuntosDiplomas ? +this.inPuntosDiplomas.value : 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vAspirante.js.map