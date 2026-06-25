# Fátima Productions

## Arquitetura

Este é um site estático em HTML, CSS e JavaScript puro. Não há etapa de build obrigatória.

- `index.html`: estrutura da página, tela de login, menu, galeria, sobre, contato, carrinho e rodapé.
- `styles.css`: identidade visual, responsividade, estados de hover, painel lateral do carrinho e tela de login.
- `script.js`: login local, interações do menu, carrinho com LocalStorage e checkout via WhatsApp.
- `assets/images`: imagens enviadas pelo usuário e assets substituíveis.

## Convenções

Mantenha o projeto sem dependências de build, salvo pedido explícito. Prefira mudanças pequenas e diretas nos três arquivos principais.

Para adicionar uma arte, duplique um `article.art-card` em `index.html` e atualize `data-id`, `data-name`, `data-price`, `data-image`, imagem, título, descrição e preço visível.

O carrinho persiste no navegador usando a chave `fatimaProductionsCart`. O login da sessão usa `sessionStorage` e é apenas uma barreira de apresentação no front-end, não autenticação segura.

O checkout usa `WHATSAPP_NUMBER` em `script.js` como número configurável. Troque esse valor pelo número real com DDI e DDD quando disponível.
