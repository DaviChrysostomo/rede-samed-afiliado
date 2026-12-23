# Publicação do site

O projeto está em `site/`. A pasta `public/` contém os arquivos de produção. As pastas originais de materiais permanecem na raiz de SAMED. O código-fonte está em `source/`.

## Prévia local

No PowerShell, dentro de `site`, execute `node preview.cjs`. Abra http://127.0.0.1:4173. As rotas são `/` e `/internacional`.

## Netlify pelo GitHub

Conecte o repositório ao projeto no Netlify e use a branch `main` para produção. O arquivo `netlify.toml` na raiz define o comando `node build.cjs --netlify`, publica `public/` e direciona a rota `/internacional` para a página correspondente. A pasta base do projeto é a raiz do repositório.

O build de produção usa o domínio principal do projeto no Netlify no sitemap e nas URLs canônicas. As prévias usam `noindex`. A versão estática carrega o GTM via JavaScript em todas as visitas e aplica a preferência antes de carregar o contêiner.

## Hostinger

1. O checkout apresentou R$ 29,90 no Essencial e R$ 69,90 no Plus, por mês e por pessoa, na verificação de 23/12/2026. Confirme a vigência das ofertas antes de iniciar campanhas. Para ajustar a mensalidade do Plus, use o argumento `--plus=XX,XX`.
2. Configure o domínio definitivo com `node build.cjs --domain=https://SEU-DOMINIO --plus=69,90`, usando o valor confirmado. Esse comando grava as URLs canônicas, os metadados sociais, o sitemap e o robots de produção. Enquanto estiver sem domínio, o build local gera uma prévia com noindex.
3. No hPanel, abra o Gerenciador de Arquivos do domínio. Envie **o conteúdo** de `public/` à raiz `public_html`, incluindo o arquivo oculto `.htaccess`. Não é necessário executar Node na hospedagem.
4. Acesse as duas rotas por HTTPS. Confira `/robots.txt`, `/sitemap.xml`, as imagens, um vídeo em cada dispositivo e os destinos de conversão. Envie o sitemap ao Google Search Console quando o domínio estiver publicado.

[Gerenciador de Arquivos da Hostinger](https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/)

## Google Tag Manager

O site usa o contêiner GTM-TGX4H8ZM. A escolha de cookies fica em Gerenciar cookies, no rodapé. O contêiner JavaScript carrega em todas as visitas, com o Modo de Consentimento avançado do Google. A preferência controla o uso de cookies de medição. Tags do Google compatíveis podem enviar sinais sem cookies quando o armazenamento está negado. Tags de terceiros precisam de verificações de consentimento configuradas no GTM. Para navegação com JavaScript desligado, `gtm-noscript.php` só abre o fallback do GTM quando a preferência de permissão já existe no navegador.

Os eventos no dataLayer são `click_assinatura`, `select_plan`, `click_afiliado`, `video_start`, `video_progress`, `video_complete`, `scroll_depth` e `faq_open`. A barra de contratação mobile usa `button_position=mobile_fixo`. A comparação envia `select_plan` e `click_assinatura` antes de abrir a etapa de cadastro do plano selecionado com os parâmetros de campanha. Os demais botões levam à seleção de planos. Confira o recebimento no Tag Assistant com acesso ao contêiner.

O clique na Home indica saída para contratação. O `begin_checkout` pertence à etapa de cadastro no domínio externo e o `purchase`, à confirmação do pagamento. Verifique a atribuição e a compra na integração do checkout. Não dispare esses dois eventos a partir de cliques da Home.

As políticas e os destinos de tags implantados dentro do contêiner devem corresponder ao uso autorizado no site.

## Samed Assistente

As respostas e as variações de pergunta estão em source/samed-chat-knowledge.json. Para editar um assunto, mantenha seu id e atualize keywords, response e suggestions. Para acrescentar um assunto, crie um id único e inclua respostas e sugestões com ids cadastrados.

Rode node build.cjs para atualizar os arquivos públicos. Em produção, mantenha a configuração de domínio indicada neste guia. O valor do Plus no assistente usa o mesmo argumento --plus do site.

A conversa funciona no navegador. O histórico da sessão guarda apenas identificadores de assunto e plano. O assistente coloca eventos categorizados na camada de dados. As tags do contêiner aplicam a preferência de cookies.

## Referências comerciais

- [Página oficial](https://www.redesamed.com.br/)
- [Checkout do parceiro](https://start.redesamed.com.br/parceirodc)
- [Rede Samed Internacional](https://www.redesamed.com.br/internacional)
- [Resumo dos benefícios por plano, desenvolvido pela fornecedora do checkout](https://m2n.com.br/clientes/samed/)
