export const UserREST = (usuario) => {
  return {
    id: usuario._id.toString(),
    nombre: usuario.nombre,
    email: usuario.email,
    telefono: usuario.telefono,
    tipo: usuario.tipo,
  }
}