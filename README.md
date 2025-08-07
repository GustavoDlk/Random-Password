# 🔐 Gerador de Senhas Seguras

Um gerador de senhas moderno, seguro e totalmente responsivo desenvolvido com HTML, CSS e JavaScript vanilla.

## ✨ Características

- **Interface Moderna**: Design glassmorphism com gradientes elegantes
- **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Geração Segura**: Algoritmo robusto para criação de senhas criptograficamente seguras
- **Indicador de Força**: Avaliação em tempo real da força da senha
- **Cópia Rápida**: Clique para copiar a senha gerada
- **Acessibilidade**: Suporte completo para leitores de tela e navegação por teclado
- **Sem Dependências**: 100% JavaScript vanilla, sem frameworks

## 🚀 Demo

[Ver Demo Online]([https://seu-usuario.github.io/random-password-generator](https://gustavodlk.github.io/Random-Password/))

## 📱 Screenshots

### Desktop
![Desktop View](./screenshots/desktop.png)

### Mobile
![Mobile View](./screenshots/mobile.png)

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Animations, gradients, flexbox e grid
- **JavaScript ES6+**: Funcionalidades modernas e responsivas
- **Google Fonts**: Tipografia Inter para melhor legibilidade

## 🎯 Funcionalidades

### Geração de Senhas
- ✅ Letras maiúsculas (A-Z)
- ✅ Letras minúsculas (a-z)
- ✅ Números (0-9)
- ✅ Símbolos especiais (!@#$%^&*...)
- ✅ Comprimento configurável (4-50 caracteres)
- ✅ Garantia de pelo menos um caractere de cada tipo selecionado

### Interface
- 🎨 Design moderno com glassmorphism
- 📱 Layout totalmente responsivo
- 🌙 Cores suaves e profissionais
- ⚡ Animações suaves e micro-interações
- 🎯 Indicador visual de força da senha

### Acessibilidade
- ♿ Navegação por teclado (Tab, Enter, Espaço)
- 🔊 Suporte para leitores de tela
- 🎯 Elementos com tamanho adequado para touch
- 📖 Labels e descrições semânticas

## 🚀 Como Usar

### Online
Acesse a [demonstração online](https://seu-usuario.github.io/random-password-generator) e comece a usar imediatamente.

### Local
1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/random-password-generator.git
   ```

2. Navegue até o diretório:
   ```bash
   cd random-password-generator
   ```

3. Abra o arquivo `index.html` no seu navegador preferido.

## 📂 Estrutura do Projeto

```
random-password-generator/
├── index.html          # Página principal
├── css/
│   └── custom.css      # Estilos principais
├── js/
│   └── app.js          # Lógica da aplicação
├── screenshots/        # Capturas de tela
├── README.md          # Documentação
└── LICENSE            # Licença MIT
```

## 🔧 Personalização

### Cores
As cores podem ser facilmente personalizadas editando as variáveis CSS no arquivo `css/custom.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #000000 0%, #007475 100%);
    --secondary-gradient: linear-gradient(135deg, #000000 0%, #446262 100%);
    --card-bg: rgba(255, 255, 255, 0.95);
    /* ... outras variáveis */
}
```

### Conjuntos de Caracteres
Os conjuntos de caracteres podem ser modificados no arquivo `js/app.js`:

```javascript
const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowerSet = "abcdefghijklmnopqrstuvwxyz"
const numberSet = "1234567890"
const symbolSet = "~!@#$%^&*()_+/{}[]|\\:;\"'<>?,.=-"
```

## 🌟 Recursos Avançados

### Algoritmo de Geração
- Uso de `Math.random()` com embaralhamento Fisher-Yates
- Garantia de pelo menos um caractere de cada tipo selecionado
- Distribuição uniforme de caracteres

### Avaliação de Força
O sistema avalia a força das senhas baseado em:
- Comprimento da senha
- Variedade de tipos de caracteres
- Pontuação de 0-8 com classificação visual

### Responsividade
- 6 breakpoints diferentes para cobertura completa
- Layout adaptativo para orientação landscape
- Otimizações específicas para dispositivos touch

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Changelog

### v1.0.0 (2025-08-07)
- ✨ Lançamento inicial
- 🎨 Interface moderna com glassmorphism
- 📱 Design totalmente responsivo
- 🔐 Geração segura de senhas
- ♿ Recursos de acessibilidade
- 📊 Indicador de força da senha

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Gustavo Araújo**
- GitHub:  (https://github.com/gustavodlk)
- LinkedIn:(https://www.linkedin.com/in/gustavodeluka/)

## 🙏 Agradecimentos

- [Google Fonts](https://fonts.google.com/) pela fonte Inter
- [CSS Gradient](https://cssgradient.io/) por inspiração nos gradientes
- Comunidade open source por inspiração e melhores práticas

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!

