let tarefas = [];

function adicionarTarefa(){

  let nome = document.getElementById("nome").value;
  let horas = Number(document.getElementById("horas").value);
  let valorHora = Number(document.getElementById("valorHora").value);

  if(nome == "" || horas == "" || valorHora == ""){
    alert("Preencha todos os campos!");
    return;
  }

  tarefas.push({
    nome,
    horas,
    valorHora
  });

  mostrarLista();

  document.getElementById("nome").value = "";
  document.getElementById("horas").value = "";
  document.getElementById("valorHora").value = "";
}

function mostrarLista(){

  let lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  tarefas.forEach(tarefa => {

    lista.innerHTML += `
      <div class="item">
        ${tarefa.nome} - ${tarefa.horas}h - R$ ${tarefa.valorHora}/h
      </div>
    `;

  });

}

function calcular(){

  let resultado = document.getElementById("resultado");
  let total = 0;

  resultado.innerHTML = "";

  tarefas.forEach(tarefa => {

    let valor = tarefa.horas * tarefa.valorHora;
    total += valor;

    resultado.innerHTML += `
      <div class="linha">
        ${tarefa.nome} = R$ ${valor.toFixed(2)}
      </div>
    `;

  });

  document.getElementById("total").innerHTML =
  `Total do Projeto: R$ ${total.toFixed(2)}`;

  document.getElementById("orcamento").scrollIntoView({
    behavior:"smooth"
  });

}

function voltar(){
  document.getElementById("inicio").scrollIntoView({
    behavior:"smooth"
  });
}

function scrollLista(){
  document.getElementById("lista").scrollIntoView({
    behavior:"smooth"
  });
}