export default class Cl_vAspiranteBootStrap {
    inNombre;
    inApellido;
    inCedula;
    inSexo;
    infechaNac;
    inpuntosIA;
    inpuntosPrep;
    inPuntosDiplomas;
    btAceptar;
    btCancelar;
    modal;
    constructor() {
        this.inNombre = document.getElementById("aspirante_inNombre");
        this.inApellido = document.getElementById("aspirante_inApellido");
        this.inCedula = document.getElementById("aspirante_inCedula");
        this.inSexo = document.getElementById("aspirante_inSexo");
        this.infechaNac = document.getElementById("aspirante_infechaNac");
        this.inpuntosIA = document.getElementById("aspirante_inpuntosIA");
        this.inpuntosPrep = document.getElementById("aspirante_inpuntosPrep");
        this.inPuntosDiplomas = document.getElementById("aspirante_inPuntosDiplomas");
        this.btAceptar = document.getElementById("aspirante_btAceptar");
        this.btCancelar = document.getElementById("aspirante_btCancelar");
        const elementoModal = document.getElementById("aspirante");
        this.modal = new bootstrap.Modal(elementoModal);
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get apellido() {
        return this.inApellido.value.trim();
    }
    get cedula() {
        return +this.inCedula.value;
    }
    get sexo() {
        return this.inSexo.value.trim();
    }
    get fechaNac() {
        const value = this.infechaNac.value.trim();
        return value ? new Date(value) : null;
    }
    get puntosIA() {
        return +this.inpuntosIA.value;
    }
    get puntosPrep() {
        return +this.inpuntosPrep.value;
    }
    get puntosDiplomas() {
        return +this.inPuntosDiplomas.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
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
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=Cl_vAspiranteBootStrap.js.map