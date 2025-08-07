# Contribuindo para o Gerador de Senhas Seguras

Obrigado por considerar contribuir para este projeto! 🎉

## 🤝 Como Contribuir

### Reportando Bugs

Se você encontrou um bug, por favor abra uma issue com:

- **Título claro** descrevendo o problema
- **Descrição detalhada** do que aconteceu
- **Passos para reproduzir** o bug
- **Comportamento esperado** vs **comportamento atual**
- **Screenshots** se aplicável
- **Informações do ambiente** (navegador, dispositivo, etc.)

### Sugerindo Melhorias

Para sugerir uma nova funcionalidade:

- Verifique se já não existe uma issue similar
- Descreva claramente a funcionalidade proposta
- Explique por que seria útil para o projeto
- Considere como a funcionalidade se encaixaria no design atual

### Pull Requests

1. **Fork** o repositório
2. **Crie uma branch** para sua funcionalidade:
   ```bash
   git checkout -b feature/nova-funcionalidade
   ```
3. **Faça suas alterações** seguindo os padrões do projeto
4. **Teste** suas alterações em diferentes navegadores
5. **Commit** suas mudanças com mensagens descritivas:
   ```bash
   git commit -m "feat: adiciona nova funcionalidade X"
   ```
6. **Push** para sua branch:
   ```bash
   git push origin feature/nova-funcionalidade
   ```
7. **Abra um Pull Request** com descrição detalhada

## 📝 Padrões de Código

### HTML
- Use HTML5 semântico
- Mantenha acessibilidade com ARIA labels
- Indentação de 4 espaços

### CSS
- Use variáveis CSS para consistência
- Siga a metodologia BEM se aplicável
- Mobile-first approach
- Indentação de 4 espaços

### JavaScript
- Use ES6+ features quando possível
- Funções const/let em vez de var
- Nomes descritivos para variáveis e funções
- Comentários para lógica complexa
- Indentação de 4 espaços

### Convenções de Commit

Use o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` para novas funcionalidades
- `fix:` para correções de bugs
- `docs:` para mudanças na documentação
- `style:` para formatação, não afeta o código
- `refactor:` para refatoração de código
- `test:` para testes
- `chore:` para tarefas de build, etc.

## 🧪 Testando

Antes de submeter um PR, teste:

### Navegadores
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

### Dispositivos
- 📱 Mobile (iOS Safari, Chrome Mobile)
- 📱 Tablet
- 💻 Desktop

### Acessibilidade
- ✅ Navegação por teclado (Tab, Enter, Espaço)
- ✅ Leitores de tela
- ✅ Alto contraste
- ✅ Zoom até 200%

### Funcionalidades
- ✅ Geração de senhas
- ✅ Cópia para clipboard
- ✅ Validação de opções
- ✅ Indicador de força
- ✅ Responsividade

## 🎨 Design Guidelines

### Cores
Mantenha consistência com as variáveis CSS:
```css
--primary-gradient: linear-gradient(135deg, #000000 0%, #007475 100%);
--secondary-gradient: linear-gradient(135deg, #000000 0%, #446262 100%);
```

### Tipografia
- Fonte principal: Inter
- Tamanhos responsivos usando variáveis CSS

### Espaçamentos
Use múltiplos de 4px para consistência:
- 4px, 8px, 12px, 16px, 20px, 24px, 32px

## 📱 Responsividade

Teste nos breakpoints:
- 360px (mobile small)
- 480px (mobile)
- 600px (mobile large)
- 768px (tablet)
- 1024px (desktop small)
- 1200px+ (desktop large)

## 🔍 Code Review

Todos os PRs passam por code review. Critérios:

- ✅ Código limpo e legível
- ✅ Funcionalidade testada
- ✅ Responsividade mantida
- ✅ Acessibilidade preservada
- ✅ Performance não degradada
- ✅ Documentação atualizada se necessário

## 💡 Dicas

- Mantenha PRs pequenos e focados
- Uma funcionalidade por PR
- Escreva mensagens de commit descritivas
- Teste em dispositivos reais quando possível
- Considere a acessibilidade em todas as mudanças

## ❓ Dúvidas

Se tiver dúvidas:
- Abra uma issue para discussão
- Verifique issues existentes
- Entre em contato através do GitHub

Obrigado por contribuir! 🚀
