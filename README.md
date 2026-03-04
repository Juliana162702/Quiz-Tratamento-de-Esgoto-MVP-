# Quiz – Tratamento de Esgoto (MVP)

Um mini sistema de quiz para treinamento de operadores e ajudantes de saneamento (baixo nível de escolaridade), com linguagem simples, visual limpo e uso fácil no celular.

No final do quiz, o participante envia o resultado para um **Google Forms**, e as respostas ficam registradas automaticamente em uma **planilha do Google Sheets**.

---

## 🎯 Objetivo

- Reforçar conceitos básicos do tratamento de esgoto (pH, DBO, DQO, OD, sólidos, coagulação, floculação)
- Fazer um **nivelamento rápido** da equipe após o treinamento
- Guardar resultados sem precisar de backend (usando Google Forms + Sheets)

---

## ✅ Como funciona

1. O participante informa **nome** e **função**
2. Responde às perguntas (múltipla escolha)
3. Ao finalizar, vê o resultado e clica em **Enviar resultado**
4. Abre um Google Forms já preenchido com:
   - Nome
   - Função
   - Pontuação
   - Questões erradas
5. O participante clica em **Enviar** no Forms
6. As respostas aparecem automaticamente na planilha (Google Sheets)

---

## 🧩 Tecnologias

- **HTML** (estrutura)
- **CSS** (tema verde/azul, responsivo)
- **JavaScript** (lógica do quiz)
- **Google Forms + Google Sheets** (armazenamento dos resultados)

Sem backend.

---

## 📁 Estrutura do projeto


/
├─ index.html
├─ styles.css
└─ app.js


---

## ⚙️ Configuração do Google Forms (obrigatório)

### 1) Crie um Google Forms com 4 campos (nessa ordem)

1. **Nome** (Resposta curta) ✅ obrigatório  
2. **Função** (Múltipla escolha) ✅ obrigatório  
   - Operador de ETE
   - Ajudante de Saneamento
3. **Pontuação** (Resposta curta) ✅ obrigatório  
4. **Erros** (Resposta curta) ✅ obrigatório  

### 2) Ajuste as configurações do Forms

Em **Configurações → Respostas**:

- Desativar **Coletar endereços de e-mail**
- Desativar **Login necessário**
- Desativar **Limitar a 1 resposta**

Em **Respostas**:

- Manter **Aceitando respostas** ativado

### 3) Gerar link de pré-preenchimento

No Forms:
- Menu (⋮) → **Preencher formulário automaticamente**
- Preencha qualquer valor de teste
- Clique **Gerar link**
- Copie o link gerado

---

## 🔧 Configurar o projeto (app.js)

### 1) Cole o link base do Forms

Use somente a parte até `usp=pp_url`, por exemplo:

```js
const FORMS_PREFILL_URL =
  "https://docs.google.com/forms/d/e/SEU_ID_AQUI/viewform?usp=pp_url";
2) Atualize os IDs entry do seu Forms

O link de pré-preenchimento terá algo assim:

...&entry.111111=Nome&entry.222222=Funcao&entry.333333=Pontuacao&entry.444444=Erros

No app.js, ajuste:

const ENTRY_NOME = "111111";
const ENTRY_FUNCAO = "222222";
const ENTRY_PONTOS = "333333";
const ENTRY_ERROS = "444444";

Se você recriar ou alterar o Forms, os números entry.* podem mudar.

▶️ Como rodar
Opção A (mais simples)

Abra o arquivo index.html no navegador.

Opção B (recomendado)

Use um servidor local (evita alguns bloqueios do navegador):

VS Code (Live Server)

Instale a extensão Live Server

Clique com o botão direito em index.html

Open with Live Server

📱 Uso no celular (treinamento)

Hospede o projeto (GitHub Pages, Netlify, Vercel ou servidor interno)

Gere um QR Code com o link do quiz

Os operadores acessam pelo celular e respondem

📊 Onde ver os resultados

No Google Forms:

Aba Respostas → ícone verde Google Sheets

Você terá uma planilha com:

Nome

Função

Pontuação

Erros

🔒 Regras do MVP

O botão Refazer só libera após clicar em Enviar resultado

O botão Começar fica inativo após iniciar (evita clique duplo)

Há botão Sair durante o quiz para voltar ao começo

🛠️ Personalização

Perguntas: editar o array quiz dentro do app.js

Tema: editar cores no :root do styles.css

Texto do resultado: editar mensagens dentro da função finish()