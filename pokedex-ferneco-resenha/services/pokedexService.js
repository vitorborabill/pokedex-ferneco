const URL_BASE = "https://pokeapi.co/api/v2/";

export async function Temporadas(idRegiao) {
  const resposta = await fetch(`${URL_BASE}generation/${idRegiao}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
  });
  return resposta.json();
}

export async function Pesquisa(idOuNome){
  const resposta = await fetch(`${URL_BASE}pokemon/${idOuNome}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
  });
  return resposta.json();
}

export async function Tipos(idOuNomeTipo) {
  const resposta = await fetch(`${URL_BASE}type/${idOuNomeTipo}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
  });
  return resposta.json();
}
  
