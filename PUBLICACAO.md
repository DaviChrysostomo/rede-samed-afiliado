# Publicação na Hostinger

O projeto está em `site/`. A pasta `public/` contém os arquivos de produção. As pastas originais de materiais permanecem na raiz de SAMED. O código-fonte está em `source/`.

## Prévia local

No PowerShell, dentro de `site`, execute `node preview.cjs`. Abra http://127.0.0.1:4173. As rotas são `/` e `/internacional`.

## Preparar a versão pública

1. O checkout do parceiro apresentou R$ 29,90 no Essencial e R$ 69,90 no Plus na verificação de 21/12/2026. Confirme a vigência das ofertas antes de iniciar campanhas. Para ajustar a mensalidade do Plus, use o argumento `--plus=XX,XX`.
2. Configure o domínio definitivo com `node build.cjs --domain=https://SEU-DOMINIO --plus=69,90`, usando o valor confirmado. Esse comando grava as URLs canônicas, os metadados sociais, o sitemap e o robots de produção. Enquanto estiver sem domínio, o build local gera uma prévia com noindex.
3. No hPanel, abra o Gerenciador de Arquivos do domínio. Envie **o conteúdo** de `public/` à raiz `public_html`, incluindo o arquivo oculto `.htaccess`. Não é necessário executar Node na hospedagem.
4. Acesse as duas rotas por HTTPS. Confira `/robots.txt`, `/sitemap.xml`, as imagens, um vídeo em cada dispositivo e os destinos de conversão. Envie o sitemap ao Google Search Console quando o domínio estiver publicado.

[Gerenciador de Arquivos da Hostinger](https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/)

## Google Tag Manager

O site usa o contêiner GTM-TGX4H8ZM. A primeira visita solicita a preferência de rastreamento. O contêiner de JavaScript carrega após permissão. Para navegação com JavaScript desligado, `gtm-noscript.php` só abre o fallback do GTM quando a preferência de permissão já existe no navegador.

Os eventos no dataLayer são `click_assinatura`, `select_plan`, `click_afiliado`, `video_start`, `video_progress`, `video_complete`, `scroll_depth` e `faq_open`. Configure e teste os gatilhos e as variáveis no Tag Assistant com acesso ao contêiner. Os cliques de assinatura podem ser testados com parâmetros de campanha na URL de entrada. A confirmação de compra depende do checkout.

As políticas e os destinos de tags implantados dentro do contêiner devem corresponder ao uso autorizado no site.

## Referências comerciais

- [Página oficial](https://www.redesamed.com.br/)
- [Checkout do parceiro](https://start.redesamed.com.br/parceirodc)
- [Rede Samed Internacional](https://www.redesamed.com.br/internacional)
- [Resumo dos benefícios por plano, desenvolvido pela fornecedora do checkout](https://m2n.com.br/clientes/samed/)
