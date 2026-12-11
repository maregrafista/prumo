# Prumo · Estoque Técnico

App de estoque do Setor de Hidrografia UNIPILOT. Funciona no celular e no computador, com ou sem internet.

## Instalar

Abra o link do app no navegador do celular.

- **Android (Chrome):** toque em ⋮ e depois em **Instalar app**.
- **iPhone (Safari):** toque em Compartilhar e depois em **Adicionar à Tela de Início**.

## Conectar aos dados da equipe

1. Peça ao administrador um **token** do GitHub com acesso ao repositório `prumo-dados`.
2. No app, toque no ícone de nuvem (canto superior direito).
3. Cole o token. Toque em **Salvar e sincronizar**.

O app guarda as alterações no aparelho. Quando há internet, ele envia as alterações para o GitHub e recebe as alterações dos colegas.

## Criar um token (administrador)

1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.
2. Repository access: **Only select repositories** → `prumo-dados`.
3. Permissions → Repository permissions → **Contents: Read and write**.
4. Escolha uma validade e copie o token.

Crie um token por pessoa. Para tirar o acesso de alguém, apague o token dela.
