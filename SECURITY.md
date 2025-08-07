# Security Policy

## Versões Suportadas

| Versão | Suportada          |
| ------ | ------------------ |
| 1.0.x  | :white_check_mark: |

## Reportando uma Vulnerabilidade

A segurança é uma prioridade máxima para este projeto. Se você descobrir uma vulnerabilidade de segurança, por favor reporte-a responsavelmente.

### Como Reportar

1. **NÃO** abra uma issue pública para vulnerabilidades de segurança
2. Envie um email para: [seu-email@exemplo.com]
3. Inclua o máximo de informações possível:
   - Descrição da vulnerabilidade
   - Passos para reproduzir
   - Impacto potencial
   - Sugestões de correção (se houver)

### O que Esperar

- **Confirmação**: Responderemos em até 48 horas
- **Avaliação**: Avaliaremos a vulnerabilidade em até 7 dias
- **Correção**: Trabalharemos para corrigir vulnerabilidades confirmadas
- **Divulgação**: Coordenaremos a divulgação responsável

### Escopo de Segurança

Este projeto lida com:
- ✅ Geração de senhas no lado do cliente
- ✅ Operações de clipboard
- ✅ Armazenamento local (se aplicável)

**Nota Importante**: Este gerador de senhas funciona inteiramente no navegador. Nenhuma senha é enviada para servidores externos.

### Práticas de Segurança Implementadas

- 🔒 **Client-side only**: Toda geração acontece no navegador
- 🎲 **Randomização segura**: Uso de `Math.random()` com embaralhamento
- 🚫 **Sem armazenamento**: Senhas não são salvas permanentemente
- 🔐 **HTTPS recomendado**: Para uso em produção
- ♿ **CSP Headers**: Recomendados para implementação

### Limitações de Segurança

- `Math.random()` não é criptograficamente seguro para aplicações críticas
- Para uso de alta segurança, considere usar `crypto.getRandomValues()`
- Este é um projeto educacional/demonstrativo

### Melhorias de Segurança Planejadas

- [ ] Implementação de `crypto.getRandomValues()` como opção
- [ ] Adição de Content Security Policy
- [ ] Análise de segurança automatizada
- [ ] Testes de penetração

---

**Obrigado por ajudar a manter este projeto seguro!**
