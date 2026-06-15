export interface TransaccionAttributes {
  id?: number;
  idiomaOrigen: string;
  textoOrigen: string;
  idiomaDestino: string;
  textoDestino: string;
  emailCliente: string;
}

export interface TransaccionCreationAttributes {
  idiomaOrigen: string;
  textoOrigen: string;
  idiomaDestino: string;
  textoDestino: string;
  emailCliente: string;
}
