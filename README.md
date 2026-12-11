# Prumo · Estoque Técnico

App de estoque do Setor de Hidrografia UNIPILOT. Funciona no celular e no computador, com ou sem internet.

## Instalar

Abra o link do app no navegador do celular.

- **Android (Chrome):** toque em ⋮ e depois em **Instalar app**.
- **iPhone (Safari):** toque em Compartilhar e depois em **Adicionar à Tela de Início**.

## Entrar

1. Abra o app. Toque no ícone de nuvem (canto superior direito).
2. Escreva a **senha da equipe**. Toque em **Entrar**.

O app guarda as alterações no aparelho. Quando há internet, ele envia as alterações para o GitHub e recebe as alterações dos colegas.

## Administrador: criar o acesso da equipe (uma vez)

1. No GitHub, crie um token: Settings → Developer settings → Fine-grained tokens → Generate new token.
   - Repository access: **Only select repositories** → `prumo-dados`.
   - Permissions → Contents: **Read and write**.
   - Escolha uma validade.
2. No app, abra a nuvem → **Administrador**. Cole o token, escreva a senha da equipe e toque em **Gerar acesso.json**.
3. No GitHub, abra o repositório `prumo`. Toque em Add file → Upload files. Envie o `acesso.json`. Confirme com Commit.

O arquivo guarda o token cifrado. Só a senha abre o arquivo. Para mudar a senha ou o token, gere outro `acesso.json` e envie de novo.
