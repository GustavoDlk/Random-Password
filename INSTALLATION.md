# 🚀 Guia de Instalação e Deploy

Este guia detalha como instalar, desenvolver e fazer deploy do Gerador de Senhas Seguras.

## 📋 Pré-requisitos

- Navegador web moderno (Chrome 60+, Firefox 60+, Safari 12+, Edge 79+)
- Git (para clonagem do repositório)
- Node.js 14+ (opcional, para desenvolvimento)

## 🔧 Instalação Local

### Método 1: Clone Simples
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/random-password-generator.git

# Entre no diretório
cd random-password-generator

# Abra index.html no seu navegador
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### Método 2: Com Servidor Local
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/random-password-generator.git
cd random-password-generator

# Instale dependências de desenvolvimento (opcional)
npm install

# Inicie servidor local
npm run dev
# ou
npx live-server .
# ou
python -m http.server 8000  # Python 3
```

## 🌐 Deploy

### GitHub Pages (Recomendado)

1. **Fork o repositório** no GitHub
2. **Vá para Settings** → **Pages**
3. **Source**: Deploy from a branch
4. **Branch**: main / (root)
5. **Save**

Sua aplicação estará disponível em: `https://seu-usuario.github.io/random-password-generator`

### Netlify

1. **Fork o repositório**
2. **Conecte ao Netlify**
3. **Build settings**:
   - Build command: (deixe vazio)
   - Publish directory: `.`
4. **Deploy**

### Vercel

1. **Fork o repositório**
2. **Importe no Vercel**
3. **Deploy automático**

### Servidor Próprio

```bash
# Upload dos arquivos via FTP/SFTP
# Certifique-se de que o servidor suporte arquivos estáticos
# Configure HTTPS para melhor segurança
```

## 🛠️ Desenvolvimento

### Estrutura do Projeto
```
random-password-generator/
├── index.html              # Página principal
├── css/
│   └── custom.css          # Estilos responsivos
├── js/
│   └── app.js              # Lógica da aplicação
├── screenshots/            # Capturas de tela
├── .github/               # Templates e workflows
├── README.md              # Documentação principal
├── CONTRIBUTING.md        # Guia de contribuição
├── SECURITY.md           # Política de segurança
├── LICENSE               # Licença MIT
└── package.json          # Metadados do projeto
```

### Scripts Disponíveis

```bash
# Servidor de desenvolvimento
npm run dev

# Servidor de produção
npm run start

# Validação de código
npm run lint:html
npm run lint:css
npm run lint:js

# Deploy para GitHub Pages
npm run deploy
```

### Variáveis CSS Importantes

```css
:root {
    --primary-gradient: linear-gradient(135deg, #000000 0%, #007475 100%);
    --secondary-gradient: linear-gradient(135deg, #000000 0%, #446262 100%);
    --card-bg: rgba(255, 255, 255, 0.95);
    --border-radius: 16px;
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Configurações JavaScript

```javascript
// Configurações principais em js/app.js
const CONFIG = {
    minLength: 4,
    maxLength: 50,
    defaultLength: 12,
    copyFeedbackDuration: 1500,
    generateAnimationDuration: 300
};
```

## 🧪 Testes

### Checklist de Testes Manuais

#### Funcionalidade
- [ ] Geração de senhas funciona
- [ ] Cópia para clipboard funciona
- [ ] Todas as opções de caracteres funcionam
- [ ] Validação de comprimento funciona
- [ ] Indicador de força aparece
- [ ] Mensagens de erro são exibidas

#### Navegadores
- [ ] Chrome (desktop/mobile)
- [ ] Firefox (desktop/mobile)
- [ ] Safari (desktop/mobile)
- [ ] Edge (desktop)

#### Responsividade
- [ ] Desktop (1920x1080+)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Mobile Small (320x568)

#### Acessibilidade
- [ ] Navegação por teclado (Tab, Enter, Espaço)
- [ ] Leitores de tela
- [ ] Alto contraste
- [ ] Zoom 200%

### Testes Automatizados (Futuro)

```bash
# Planejado para v1.1.0
npm run test:unit
npm run test:e2e
npm run test:accessibility
```

## 📱 PWA (Progressive Web App)

Para transformar em PWA, adicione:

1. **Service Worker**
2. **Web App Manifest**
3. **Ícones PWA**

Exemplo de manifest.json:
```json
{
  "name": "Gerador de Senhas Seguras",
  "short_name": "Password Gen",
  "description": "Gerador de senhas seguras e responsivo",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#007475",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

## 🔒 Segurança

### Para Uso em Produção

1. **HTTPS obrigatório**
2. **Content Security Policy**:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; font-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;">
```

3. **Headers de Segurança**:
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## 📊 Analytics (Opcional)

Para adicionar analytics, considere:
- Google Analytics 4
- Plausible Analytics (privacy-focused)
- Simple Analytics

## 🚀 Performance

### Otimizações Implementadas
- ✅ Fontes precarregadas
- ✅ CSS otimizado
- ✅ JavaScript modular
- ✅ Imagens otimizadas
- ✅ Cache do navegador

### Métricas Esperadas
- **First Contentful Paint**: < 1s
- **Largest Contentful Paint**: < 2s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 📞 Suporte

Se encontrar problemas:

1. Verifique os [Issues existentes](https://github.com/seu-usuario/random-password-generator/issues)
2. Consulte a [documentação](README.md)
3. Abra um [novo issue](https://github.com/seu-usuario/random-password-generator/issues/new)

---

**Feito com ❤️ por Gustavo Araújo**
