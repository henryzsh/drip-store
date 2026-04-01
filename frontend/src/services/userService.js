// export async function createUserRequest(data) {
//     const response = await api.post("/users", data);
//     return response.data;
// }

// export async function createAddressRequest(data) {
//     const response = await api.post("/address", data);
//     return response,data;
// }

// dados mockados para teste
export async function createUserRequest(data) {
  console.log('criar usuário:', data)

  return {
    usuario_id: 1,
    detail: 'Usuário criado com sucesso!'
  }
}

export async function createAddressRequest(data) {
  console.log('criar endereço:', data)

  return {
    detail: 'Endereço criado com sucesso!'
  }
}