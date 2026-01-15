# 🛒 Checkout Summary Card

> Uma interface de resumo de pedido elegante, desenvolvida para praticar conceitos modernos de JavaScript (ES6+) e manipulação de DOM.

![Badge Status](https://img.shields.io/badge/Status-Concluído-green)
![Badge Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20Tailwind%20%7C%20JS-blue)

---

## 📸 Preview

![Preview do Projeto](./assets/img/image.png)

## 🚀 Sobre o Projeto

Este projeto consiste em uma página de **Checkout / Resumo de Pedido** responsiva e interativa. O objetivo principal foi aplicar conceitos de **Destructuring** (Desestruturação) de Objetos e Arrays para manipular dados complexos simulando uma resposta de API.


## 🎯 Funcionalidades & Conceitos Aplicados

### 💻 JavaScript (ES6+)
- **Object Destructuring:** Extração limpa de dados aninhados (`const { email } = customer`).
- **Array Destructuring:** Captura de elementos específicos de listas.
- **Spread Operator & Imutabilidade:** Uso de `[...items].reverse()` para acessar o último item sem alterar o array original.
- **Manipulação do DOM:** Atualização dinâmica de conteúdo HTML.


### 🎨 UI/UX
- **Feedback Loop:** Botão interativo que muda de estado (Texto -> Spinner -> Confirmação).
- **Formatadores:** Formatação automática de moeda (BRL).

## 🛠️ Tecnologias Utilizadas

* **HTML5** Semântico
* **Tailwind CSS** (via CDN para prototipagem rápida)
* **Vanilla JavaScript** (ES6+)

## 📂 Estrutura de Dados

O projeto manipula um objeto complexo simulando um backend:

```javascript
const orderData = {
    customer: { ... }, // Dados aninhados
    items: [ ... ],    // Lista de produtos
    shippingAddress: { ... } // Endereço
};
```

## 🚀 Como executar

Basta clonar o repositório e abrir o arquivo `index.html` no seu navegador.

```bash
# Clone este repositório
$ git clone git remote add origin https://github.com/Alicia-Alexia/resumo_pedido.git

# Acesse a pasta do projeto no terminal/cmd
$ cd resumo_pedido
# Abra o index.html no navegador
```

## 📂 Estrutura de Arquivos

A estrutura foi pensada para projetos estáticos, mantendo a raiz limpa e os recursos organizados:

/resumo_pedido

    │
    ├── assets/              <-- Pasta principal de recursos
    │   ├── js/              <-- Pasta específica para Scripts
    │   │   └── script.js
    │   │
    │   │
    │   └── img/ 
    |        └── image.png     
    │
    ├── index.html           
    └── README.md         <-- Documentação


## 🤝 Autor
Desenvolvido por Alicia como parte de estudos em Frontend Development.