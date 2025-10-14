export const DireccionREST = (direccion) => {
  return {
    id: direccion._id.toString(),
    calle: direccion.calle,
    altura: direccion.altura,
    piso: direccion.piso,
    departamento: direccion.departamento,
    codigoPostal: direccion.codigoPostal,
    ciudad: direccion.ciudad,
    provincia: direccion.provincia,
    pais: direccion.pais,
    usuario: direccion.usuario.toString(),
  }
}

export const DireccionCortaREST = (direccion) => {
  return {
    calle: direccion.calle,
    altura: direccion.altura,
    piso: direccion.piso,
    departamento: direccion.departamento
  }
}