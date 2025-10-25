# IMC Calculator

A **IMC Calculator** é um projeto simples desenvolvido em **React** com **JavaScript**.

Ele permite que o usuário calcule o **Índice de Massa Corporal (IMC)** a partir da altura e peso informados, exibindo a classificação correspondente.

## 🛠 Tecnologias Utilizadas

- **React** (JS)  
- **Vite** (ferramenta de build moderna)  
- **CSS Modules** (estilização modular) 

## 💻 Como usar via Fork

### 1. Fork do repositório
Clique no botão **Fork** no GitHub para criar uma cópia do repositório na sua conta.

### 2. Clonar seu fork localmente
```
git clone https://github.com/<seu-usuario>/calculadora-imc-react.git
cd calculadora-imc-react
```

## Instalar dependências
```sh
npm install
```

### Rodar o projeto em desenvolvimento:
```sh
npm run dev
```

### Gerar build para produção:
```sh
npm run build
```

### Testar build:
```sh
npm run preview
```

## 💡 Funcionalidades

- Cálculo do IMC a partir da altura e peso inseridos pelo usuário.  
- Classificação do IMC com base nos valores calculados:
    - Abaixo do peso
    - Peso normal
    - Sobrepeso
    - Obesidade grau I
    - Obesidade grau II
    - Obesidade grau III
- Mensagem de erro se os valores inseridos forem menores ou iguais a 0.

## 🎨 Estilização

- Layout centralizado horizontalmente utilizando **Flexbox**.  
- Inputs e botão com **feedback visual** (hover/focus).  
- Harmonização de cores e tipografia para uma interface limpa e agradável.  
- Utilização de **CSS Modules** para isolamento de estilos e modularidade.
- Layout **responsivo**, adaptando-se a diferentes tamanhos de tela.

## 📁 Estrutura de Componentes

- **App.jsx** – container principal que gerencia o estado e contém toda a lógica do projeto.  
- **Form.jsx** – componente responsável pelos inputs e botão de cálculo.  
- **Result.jsx** – componente responsável por exibir o IMC calculado e a classificação.
