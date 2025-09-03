# 🎓 Popup no Google Sala de Aula (Protótipo)

Este projeto é um **protótipo de extensão do Chrome** que simula a exibição de popups na interface do [Google Sala de Aula](https://classroom.google.com/), com o objetivo de explorar formas alternativas de melhorar a comunicação com o usuário dentro da plataforma.

⚠️ **Atenção**: este projeto tem **fins exclusivamente acadêmicos** (TCC) e **não está vinculado ao Google**, nem coleta dados do usuário.


---

## 🚀 Como instalar a extensão (modo desenvolvedor)

1. Faça o download ou clone este repositório.
2. Acesse o Chrome e entre em: `chrome://extensions/`
3. Ative o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **"Carregar sem compactação"**.
5. Selecione a pasta `popup-classroom/` que contém o `manifest.json`.
6. Acesse o Google Sala de Aula: [https://classroom.google.com](https://classroom.google.com)

---

## 💡 Funcionalidades

- Exibe **popup inicial** ao carregar o Classroom.
- Mostra **popup informativo** ao clicar no botão flutuante "Popup".
- **Atalho de teclado**: `Alt + Shift + P` também dispara popup.
- Detecta novas postagens com palavras como "Atividade", "Tarefa", "Aviso" e exibe popup automaticamente (via `MutationObserver`).
- **Rate limit** para evitar spam (1 popup a cada 15 segundos).

---

## 🎨 Personalização

Você pode editar:

- ✅ **Textos do popup**: no arquivo `content.js` (função `criarPopup`).
- 🎨 **Cores e tamanhos**: no `style.css`, alterando as variáveis `--popup-bg`, `--popup-fg`, `font-size`, `padding` e `max-width`.
- ⌨️ **Atalhos**: altere o evento de teclado no trecho `keydown` (`Alt + Shift + P` por padrão).
- 🔍 **Detecção automática**: edite a heurística do `MutationObserver` para usar seletores mais específicos, se necessário.

---

## 📚 Propósito do projeto

Este projeto foi desenvolvido como parte de um **Trabalho de Conclusão de Curso (TCC)**, com o objetivo de **demonstrar a viabilidade técnica e visual** da implementação de popups informativos no Google Sala de Aula.

A proposta visa facilitar a visibilidade de atualizações na plataforma e investigar o impacto desse tipo de recurso na experiência do usuário.

> Para mais detalhes, consulte a seção de Metodologia e Análise de Viabilidade no trabalho acadêmico.

---

## 🔐 Sobre privacidade e segurança

- ❌ Nenhuma informação do usuário é acessada ou enviada para fora do navegador.
- ✅ Tudo é executado localmente, sem necessidade de login adicional ou permissões especiais.

---

## 📎 Referências técnicas

- [Documentação oficial da API do Google Classroom](https://developers.google.com/classroom?utm_source=chatgpt.com)
- [MutationObserver (MDN)](https://developer.mozilla.org/pt-BR/docs/Web/API/MutationObserver)
- [Manifest V3 - Chrome Extensions](https://developer.chrome.com/docs/extensions/mv3/intro/)

---

## 📄 Licença

Este projeto é disponibilizado apenas para fins educacionais.  
Você pode modificar e usar localmente para testes e pesquisas.  
Distribuição comercial ou uso em produção **não são recomendados**.



