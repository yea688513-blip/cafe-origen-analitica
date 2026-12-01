class Coder {
    constructor(nombre, notas = []) {
        this.nombre = nombre;
        this.notas = notas;
    }
    get promedio() {
        if (!this.notas.length) return 0;
        return this.notas.reduce((a, b) => a + b, 0) / this.notas.length;
    }
    get estado() {
        if (this.promedio >= 3) return "al dia";
        else if(this.promedio >=4.5) return "destacado";
        return "en riesgo";
        

    }
}