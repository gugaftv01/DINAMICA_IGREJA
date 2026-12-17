# DINAMICA_IGREJA

Dinâmicas bíblicas para o culto, com telão no monitor 2: https://gugaftv01.github.io/DINAMICA_IGREJA/

## Acesso (ADM)

Só entra quem toca em **Entrar com Google** com a própria conta e está na lista de ADM do Firestore. O telão (`?telao`) também pede o login (a janela aberta pelo botão "Projetar" no mesmo navegador entra direto). Se não der para conferir o acesso, a página não libera. Quem garante isso são as regras do Firestore em [`firestore.rules`](firestore.rules).

Para ligar, no Firebase Console do projeto `dinamica-igreja`:

1. Authentication > Sign-in method: ative o provedor **Google**.
2. Authentication > Settings > Authorized domains: confirme que `gugaftv01.github.io` está na lista.
3. Firestore Database > Dados: crie a coleção `admins` e, dentro dela, um documento para cada ADM com o **ID igual ao e-mail Gmail dele, em minúsculas** (pode ter um campo qualquer, por exemplo `nome`).
4. Firestore Database > Regras: cole o conteúdo de `firestore.rules` e publique.

Para tirar ou pôr um ADM, apague ou crie o documento dele em `admins`. Nenhum e-mail fica no código.
