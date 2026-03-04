// app.js - Versão sem botão sair

const FORMS_PREFILL_URL =
"https://docs.google.com/forms/d/e/1FAIpQLSdOJJISMji9y-zR4BWqDD7kgTHTnjY2d-MeYD47ePXo6IR4Kg/viewform?usp=pp_url";

const quiz = [
  // QUESTÕES EXISTENTES (adaptadas para ficarem ainda mais claras)
  {
    tema:"pH",
    questao:"O que o pH nos diz sobre a água?",
    opcoes:{
      A:"Se a água está quente ou fria.",
      B:"Se a água está ácida, neutra ou básica.",
      C:"Se a água tem muita sujeira.",
      D:"Se a água tem cheiro forte."
    },
    correta:"B",
    explicacao:"pH mostra se a água está ácida (pH baixo), neutra (pH 7) ou básica (pH alto). É como um termômetro da acidez!"
  },
  {
    tema:"Alcalinidade",
    questao:"Qual a função da Alcalinidade na água?",
    opcoes:{
      A:"Deixar a água mais colorida.",
      B:"Fazer a água ficar mais ácida.",
      C:"Proteger o pH da água pra ele não mudar fácil.",
      D:"Ajudar a água a congelar mais rápido."
    },
    correta:"C",
    explicacao:"Alcalinidade é como uma 'reserva' que segura o pH. Se alguém jogar ácido na água, a alcalinidade ajuda a não cair o pH de repente."
  },
  {
    tema:"DBO e DQO",
    questao:"Qual a principal diferença entre DBO e DQO?",
    opcoes:{
      A:"DBO mede a sujeira que as bactérias comem, DQO mede toda a sujeira que pode ser oxidada.",
      B:"DBO é rápido, DQO é demorado.",
      C:"DBO mede a cor, DQO mede o cheiro.",
      D:"DBO é pra água limpa, DQO é pra água suja."
    },
    correta:"A",
    explicacao:"DBO é o que as bactérias conseguem comer (sujeira biodegradável). DQO é toda sujeita que pode ser queimada quimicamente."
  },
  {
    tema:"Coagulação",
    questao:"O que acontece na etapa de Coagulação?",
    opcoes:{
      A:"A sujeira se junta em bolinhas grandes.",
      B:"Entra um produto que tira a 'carga' da sujeira miúda.",
      C:"A água é filtrada pra tirar areia.",
      D:"A água é aquecida pra matar bactérias."
    },
    correta:"B",
    explicacao:"Na coagulação, a gente adiciona produto (como sulfato) pra neutralizar a eletricidade da sujeira miúda. Assim ela para de se repelir."
  },
  {
    tema:"Floculação",
    questao:"Pra que serve a Floculação?",
    opcoes:{
      A:"Pra deixar a água com cheiro bom.",
      B:"Pra juntar a sujeira em flocos maiores e mais pesados.",
      C:"Pra colocar mais sujeira na água.",
      D:"Pra medir pH."
    },
    correta:"B",
    explicacao:"Depois da coagulação, a floculação faz a sujeira se juntar formando flocos grandes que vão decantar (afundar)."
  },
  {
    tema:"Sólidos Suspensos",
    questao:"O que são Sólidos Suspensos?",
    opcoes:{
      A:"Sujeira que não dá pra ver.",
      B:"Sujeira que dá pra ver e deixa a água turva (tipo barro).",
      C:"Sal dissolvido na água.",
      D:"Oxigênio que bactéria usa."
    },
    correta:"B",
    explicacao:"Sólidos suspensos são as partículas que boiam na água e deixam ela turva. Exemplo: terra, areia fina, restos de comida."
  },
  {
    tema:"Fixos e Voláteis",
    questao:"Se queimarmos a sujeira da água, o que os Sólidos Voláteis representam?",
    opcoes:{
      A:"Areia e pedrinhas que sobram.",
      B:"Matéria orgânica que queima e vira fumaça.",
      C:"A água que evaporou.",
      D:"Produtos químicos adicionados."
    },
    correta:"B",
    explicacao:"Sólidos voláteis são a parte orgânica que queima. Exemplo: restos de comida, fezes, folhas. Já os fixos são areia e terra que viram cinza."
  },
  {
    tema:"Oxigênio Dissolvido (OD)",
    questao:"Por que o OD é importante no tratamento?",
    opcoes:{
      A:"Deixa a água mais bonita.",
      B:"É o ar que as bactérias precisam pra trabalhar e comer a sujeira.",
      C:"Deixa a água mais fria.",
      D:"Faz a sujeira afundar mais rápido."
    },
    correta:"B",
    explicacao:"As bactérias boas que limpam a água precisam de oxigênio pra respirar e comer a sujeira. Sem oxigênio, elas morrem."
  },
  {
    tema:"Eficiência de Remoção",
    questao:"O que é alta eficiência de remoção?",
    opcoes:{
      A:"A estação gasta muita energia.",
      B:"A estação tira pouca sujeira.",
      C:"A estação tira muita sujeira e a água sai mais limpa.",
      D:"A água sai com cheiro ruim."
    },
    correta:"C",
    explicacao:"Alta eficiência = a estação tá trabalhando bem, tirando bastante sujeira. A água entra suja e sai limpinha!"
  },
  
  // NOVAS QUESTÕES (baseadas no material do treinamento)
  {
    tema:"pH Ácido com Alcalinidade Alta",
    questao:"É possível a água estar ácida (pH baixo) mas ter alcalinidade alta?",
    opcoes:{
      A:"Não, se o pH é ácido a alcalinidade é sempre zero.",
      B:"Sim, porque a alcalinidade é uma reserva, mesmo com pH ácido agora.",
      C:"Sim, mas só se a água estiver quente.",
      D:"Não, uma coisa anula a outra."
    },
    correta:"B",
    explicacao:"Sim! É que nem uma conta bancária: o pH é o dinheiro que você tem na mão agora (pouco), a alcalinidade é sua reserva na poupança (muita)."
  },
  {
    tema:"DBO Alta",
    questao:"Se um rio tem DBO alta, o que isso significa?",
    opcoes:{
      A:"O rio está muito limpo e com muito oxigênio.",
      B:"Tem muita sujeira que as bactérias vão comer, gastando oxigênio.",
      C:"A água está com muito cloro.",
      D:"O rio está congelando."
    },
    correta:"B",
    explicacao:"DBO alta = muita comida pra bactéria. Elas vão comer e gastar oxigênio. Se gastar todo oxigênio, os peixes morrem."
  },
  {
    tema:"Sólidos Sedimentáveis",
    questao:"O que são sólidos sedimentáveis ou decantáveis?",
    opcoes:{
      A:"Sujeira tão pequena que não dá pra ver.",
      B:"Sujeira que boia na superfície.",
      C:"Partículas que afundam naturalmente se a água parar.",
      D:"Sal que dissolveu na água."
    },
    correta:"C",
    explicacao:"São os sólidos pesados que, se você deixar a água parada num copo, vão pro fundo. Exemplo: areia, barro pesado."
  },
  {
    tema:"Sólidos Dissolvidos",
    questao:"O que são sólidos dissolvidos na água?",
    opcoes:{
      A:"Sujeira que dá pra ver a olho nu.",
      B:"Sal e minerais que se misturaram na água e não dá pra ver.",
      C:"Pedras no fundo do rio.",
      D:"Bactérias que causam doenças."
    },
    correta:"B",
    explicacao:"Sólidos dissolvidos são tipo sal no tempero da comida: você não vê, mas ele tá lá. Exemplo: sal, cálcio, magnésio."
  },
  {
    tema:"Relação DQO/DBO",
    questao:"Se a DQO é muito maior que a DBO, o que isso indica?",
    opcoes:{
      A:"A água está limpa e própria para beber.",
      B:"Tem sujeira que as bactérias não conseguem comer (produtos químicos).",
      C:"O pH está muito ácido.",
      D:"A água está gelada."
    },
    correta:"B",
    explicacao:"Quando DQO é bem maior que DBO, significa que tem sujeira química que as bactérias não degradam. Exemplo: óleo, solventes."
  },
  {
    tema:"Decantação",
    questao:"Pra que serve a decantação depois da floculação?",
    opcoes:{
      A:"Pra matar as bactérias com cloro.",
      B:"Pra deixar os flocos grandes afundarem e separar a sujeira da água.",
      C:"Pra esquentar a água.",
      D:"Pra medir o pH."
    },
    correta:"B",
    explicacao:"Depois que a sujeira vira floco grande (floculação), a gente deixa a água parada pra ela afundar. A água limpa fica em cima."
  }
];

// Elementos
const startScreen = document.getElementById("startScreen");
const quizScreen  = document.getElementById("quizScreen");
const resultScreen= document.getElementById("resultScreen");

const nomeEl = document.getElementById("nome");
const turnoEl = document.getElementById("turno");
const startBtn = document.getElementById("startBtn");

const counterEl = document.getElementById("counter");
const topicEl = document.getElementById("topic");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");

const feedbackEl = document.getElementById("feedback");
const fbTitleEl = document.getElementById("fbTitle");
const fbTextEl = document.getElementById("fbText");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const barEl = document.getElementById("bar");

const scoreEl = document.getElementById("score");
const msgEl = document.getElementById("msg");
const hintTextEl = document.getElementById("hintText");
const sendBtn = document.getElementById("sendBtn");
const restartContainer = document.getElementById("restartContainer");
const restartFromResultBtn = document.getElementById("restartFromResultBtn");

// Estado
let idx = 0;
let score = 0;
let locked = false;
let erros = [];
let respostas = new Array(quiz.length).fill(null);

// Funções
function show(screen){
  startScreen.classList.remove("show");
  quizScreen.classList.remove("show");
  resultScreen.classList.remove("show");
  screen.classList.add("show");
}

function resetQuiz(){
  idx = 0;
  score = 0;
  locked = false;
  erros = [];
  respostas = new Array(quiz.length).fill(null);
  barEl.style.width = "0%";
  feedbackEl.classList.remove("show");
  nextBtn.disabled = true;
  prevBtn.disabled = true;
}

function render(){
  locked = false;
  
  const q = quiz[idx];
  const respostaDada = respostas[idx];
  
  counterEl.textContent = `Pergunta ${idx+1}/${quiz.length}`;
  topicEl.textContent = `Tema: ${q.tema}`;
  questionEl.textContent = q.questao;

  const progress = Math.round(((idx + 1) / quiz.length) * 100);
  barEl.style.width = progress + "%";

  answersEl.innerHTML = "";
  
  ["A","B","C","D"].forEach(key=>{
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.dataset.key = key;
    btn.textContent = `${key}) ${q.opcoes[key]}`;
    
    if (respostaDada) {
      btn.disabled = true;
      if (key === q.correta) {
        btn.classList.add("correct");
      }
      if (key === respostaDada && respostaDada !== q.correta) {
        btn.classList.add("wrong");
      }
    }
    
    btn.addEventListener("click", ()=>choose(key, btn));
    answersEl.appendChild(btn);
  });

  if (respostaDada) {
    mostrarFeedbackSalvo(q, respostaDada);
    nextBtn.disabled = false;
  } else {
    feedbackEl.classList.remove("show");
    nextBtn.disabled = true;
  }

  prevBtn.disabled = idx === 0;
}

function mostrarFeedbackSalvo(q, respostaDada) {
  if (respostaDada === q.correta) {
    fbTitleEl.textContent = "✅ Boa!";
    fbTitleEl.style.color = "var(--success)";
  } else {
    fbTitleEl.textContent = "❌ Quase…";
    fbTitleEl.style.color = "var(--error)";
  }
  fbTextEl.textContent = q.explicacao;
  feedbackEl.classList.add("show");
}

function choose(key, btn){
  if(locked) return;
  if(respostas[idx] !== null) return;
  
  locked = true;

  const q = quiz[idx];
  const correct = q.correta;

  [...answersEl.querySelectorAll("button.option")].forEach(b=>b.disabled=true);

  respostas[idx] = key;

  if(key === correct){
    btn.classList.add("correct");
    score++;
    fbTitleEl.textContent = "✅ Boa!";
    fbTitleEl.style.color = "var(--success)";
  }else{
    btn.classList.add("wrong");
    const correctBtn = answersEl.querySelector(`button[data-key="${correct}"]`);
    if(correctBtn) correctBtn.classList.add("correct");
    fbTitleEl.textContent = "❌ Quase…";
    fbTitleEl.style.color = "var(--error)";
    erros.push(idx+1);
  }

  fbTextEl.textContent = q.explicacao;
  feedbackEl.classList.add("show");
  nextBtn.disabled = false;
}

function finish(){
  barEl.style.width = "100%";

  // Esconde botão recomeçar (ainda não pode)
  restartContainer.style.display = "none";
  
  // Atualiza pontuação
  scoreEl.textContent = `${score}/${quiz.length}`;

  // Mensagem baseada na pontuação
  const pct = Math.round((score/quiz.length)*100);
  let msg = "";
  if(pct >= 90) msg = "🌟 Top! Tá bem alinhado!";
  else if(pct >= 70) msg = "👍 Bom! Só revisar o que errou.";
  else if(pct >= 50) msg = "📚 Tá indo. Lê as explicações e tenta de novo.";
  else msg = "💪 Sem estresse. Faz com calma que pega.";
  msgEl.textContent = msg;

  // Mensagem especial se acertou tudo
  if (score === quiz.length) {
    hintTextEl.textContent = "🎉 PARABÉNS! Você acertou todas! 🌟";
    hintTextEl.style.background = "linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)";
    hintTextEl.style.color = "#1a3b4f";
    hintTextEl.style.fontWeight = "bold";
    hintTextEl.style.padding = "1rem";
    hintTextEl.style.borderRadius = "var(--radius-sm)";
  } else {
    hintTextEl.textContent = "Clique em Enviar resultado e depois poderá recomeçar!";
    hintTextEl.style.background = "";
    hintTextEl.style.color = "";
    hintTextEl.style.fontWeight = "";
    hintTextEl.style.padding = "";
  }

  show(resultScreen);
}

function buildFormsUrl() {
  const nome = nomeEl.value.trim();
  const funcao = turnoEl.value.trim();
  const pontos = `${score}/${quiz.length}`;
  const errosTxt = erros.length ? `Errou: ${erros.join(", ")}` : "Nenhum erro! 🎉";

  return (
    FORMS_PREFILL_URL +
    "&entry.628570865=" + encodeURIComponent(nome) +
    "&entry.1331393348=" + encodeURIComponent(funcao) +
    "&entry.1842904415=" + encodeURIComponent(pontos) +
    "&entry.102901821=" + encodeURIComponent(errosTxt)
  );
}

// Event Listeners
nextBtn.addEventListener("click", ()=>{
  if(idx < quiz.length - 1){
    idx++;
    render();
  }else{
    finish();
  }
});

prevBtn.addEventListener("click", ()=>{
  if(idx > 0){
    idx--;
    render();
  }
});

startBtn.addEventListener("click", ()=>{
  const nome = nomeEl.value.trim();
  const turno = turnoEl.value.trim();

  if(!nome || !turno){
    alert("Coloca seu nome e sua função rapidinho 🙂");
    return;
  }

  resetQuiz();
  show(quizScreen);
  render();
});

sendBtn.addEventListener("click", (e) => {
  e.preventDefault();
  
  const url = buildFormsUrl();
  if (!url) {
    alert("Ops, não consegui montar o link do formulário.");
    return;
  }

  // Abre em nova aba
  window.open(url, '_blank', 'noopener,noreferrer');

  // Mostra o botão recomeçar
  restartContainer.style.display = "block";
  
  // Atualiza mensagem
  if (score === quiz.length) {
    hintTextEl.textContent = "🎉 INCRÍVEL! Agora pode recomeçar! 🌟";
  } else {
    hintTextEl.textContent = "Boa! Agora pode recomeçar o quiz 🙂";
  }
});

// Botão recomeçar
restartFromResultBtn.addEventListener("click", ()=>{
  if(confirm("Recomeçar o quiz?")){
    resetQuiz();
    show(quizScreen);
    render();
  }
});

// Mostra tela inicial
show(startScreen);