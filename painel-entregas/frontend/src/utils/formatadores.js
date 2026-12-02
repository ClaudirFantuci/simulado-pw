export const formatarMoeda = (valor) =>
  Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const formatarPeso = (peso) =>
  `${Number(peso || 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} kg`;
