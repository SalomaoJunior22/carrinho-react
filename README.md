
# Carrinho de Compras em React

Projeto do Entregável 3 de Desenvolvimento de Interfaces Dinâmicas e Reativas (Interatividade e useState), feito com React, Vite e Tailwind CSS.

## O que o projeto contém

- **Parte 1:** contador simples com `useState`.
- **Parte 2:** carrinho de compras com lista de produtos, adicionar e remover itens, valor total e feedback visual no botão ao adicionar.
- **Parte 3:** formulário de checkout com validação do campo de nome (borda vermelha e mensagem de erro).
- **Parte 4:** reflexão abaixo.

## Como executar

1. Instale as dependências: `npm install`
2. Inicie o projeto: `npm run dev`
3. Abra no navegador: http://localhost:5173/

## Parte 4: Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React decide se precisa redesenhar a tela comparando o valor antigo do estado com o novo. Quando usamos `carrinho.push(item)`, alteramos a mesma lista que já existia: ela continua sendo a mesma lista na memória, apenas com um item a mais. Para o React, o valor antigo e o novo são iguais, então ele pode não perceber a mudança e a tela não é atualizada. Além disso, mudar o estado diretamente ignora a função atualizadora (`setCarrinho`), que é o único caminho oficial para avisar o React de que algo mudou.

O spread operator resolve isso. Ao escrever `[...carrinho, item]`, criamos uma lista nova, com todos os itens antigos copiados e o novo item no final, e entregamos essa lista ao `setCarrinho`. Como é uma lista diferente da anterior, o React percebe a mudança e redesenha o componente. Isso também mantém o estado imutável: o valor antigo não é alterado, o que deixa o código mais previsível e evita erros difíceis de encontrar.

Neste projeto, usei esse princípio ao adicionar itens (`[...carrinho, produto]`) e ao remover itens (`carrinho.filter(...)`, que também devolve uma lista nova).