export default class Cl_mPersona{
    private _nombre: string = "";
    private _apellido: string = "";
    private _cedula: number = 0;
    private _sexo: string = "";
    private _fechaNac: Date| null = null;
   constructor({ nombre, apellido, cedula, sexo, fechaNac }: { nombre: string; apellido: string; cedula: number; sexo: string; fechaNac: Date| null; }) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.cedula = cedula;
    this.sexo = sexo;
    this.fechaNac = fechaNac;
  }
  get nombre(): string {
    return this._nombre;
  }
  set nombre(value: string) {
    this._nombre = value;
  }
   get apellido(): string {
    return this._apellido;
  }
  set apellido(value: string) {
    this._apellido = value;
  }
  get cedula(): number {
    return this._cedula;
  }
  set cedula(value: number) {
    this._cedula = value;
  }
   get sexo(): string {
    return this._sexo;
  }
  set sexo(value: string) {
    this._sexo = value;
  }
  get fechaNac(): Date| null {
    return this._fechaNac;
  }
  set fechaNac(value: Date| null) {
    this._fechaNac = value;
  } 
}