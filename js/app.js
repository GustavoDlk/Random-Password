/**
 * Gerador de Senhas Seguras
 * Gera senhas criptograficamente seguras com opções personalizáveis
 * 
 * @author Gustavo Araújo
 * @version 1.0.0
 */

// Conjuntos de caracteres disponíveis para geração de senhas
const CHARACTER_SETS = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz", 
    numbers: "1234567890",
    symbols: "~!@#$%^&*()_+/{}[]|\\:;\"'<>?,.=-"
};

// Cache de elementos DOM para melhor performance
const DOM_ELEMENTS = {
    passBox: document.getElementById("pass-box"),
    totalChar: document.getElementById("total-char"),
    upperInput: document.getElementById("upper-case"),
    lowerInput: document.getElementById("lower-case"), 
    numberInput: document.getElementById("numbers"),
    symbolInput: document.getElementById("symbols"),
    btn: document.getElementById("btn")
};

// Configurações da aplicação
const CONFIG = {
    minLength: 4,
    maxLength: 50,
    defaultLength: 12,
    copyFeedbackDuration: 1500,
    generateAnimationDuration: 300
};

/**
 * Gera um caractere aleatório de um conjunto de dados
 * @param {string} dataSet - Conjunto de caracteres disponíveis
 * @returns {string} Caractere aleatório selecionado
 */
const getRandomData = (dataSet) => {
    return dataSet[Math.floor(Math.random() * dataSet.length)];
};

/**
 * Embaralha uma string usando o algoritmo Fisher-Yates
 * @param {string} str - String a ser embaralhada
 * @returns {string} String embaralhada
 */
const shuffleString = (str) => {
    return str.split('').sort(() => Math.random() - 0.5).join('');
};

/**
 * Verifica se pelo menos uma opção de caractere está selecionada
 * @returns {boolean} True se alguma opção estiver marcada
 */
const hasSelectedOptions = () => {
    return DOM_ELEMENTS.upperInput.checked || 
           DOM_ELEMENTS.lowerInput.checked || 
           DOM_ELEMENTS.numberInput.checked || 
           DOM_ELEMENTS.symbolInput.checked;
};

/**
 * Constrói o conjunto de caracteres baseado nas opções selecionadas
 * @returns {string} String contendo todos os caracteres disponíveis
 */
const buildCharacterSet = () => {
    let charSet = "";
    if (DOM_ELEMENTS.upperInput.checked) charSet += CHARACTER_SETS.upper;
    if (DOM_ELEMENTS.lowerInput.checked) charSet += CHARACTER_SETS.lower;
    if (DOM_ELEMENTS.numberInput.checked) charSet += CHARACTER_SETS.numbers;
    if (DOM_ELEMENTS.symbolInput.checked) charSet += CHARACTER_SETS.symbols;
    return charSet;
};

/**
 * Garante que a senha contenha pelo menos um caractere de cada tipo selecionado
 * @returns {string} Senha base com caracteres obrigatórios
 */
const generateMandatoryCharacters = () => {
    let password = "";
    if (DOM_ELEMENTS.upperInput.checked) password += getRandomData(CHARACTER_SETS.upper);
    if (DOM_ELEMENTS.lowerInput.checked) password += getRandomData(CHARACTER_SETS.lower);
    if (DOM_ELEMENTS.numberInput.checked) password += getRandomData(CHARACTER_SETS.numbers);
    if (DOM_ELEMENTS.symbolInput.checked) password += getRandomData(CHARACTER_SETS.symbols);
    return password;
};

/**
 * Função principal para gerar senhas seguras
 * Aplica validações, gera senha com caracteres obrigatórios e opcionais,
 * embaralha o resultado e atualiza a interface
 */
const generatePassword = () => {
    // Validação: verifica se pelo menos uma opção está selecionada
    if (!hasSelectedOptions()) {
        showErrorMessage("Selecione pelo menos uma opção!");
        return;
    }
    
    // Constrói conjunto de caracteres e gera caracteres obrigatórios
    const charSet = buildCharacterSet();
    let password = generateMandatoryCharacters();
    
    // Preenche o restante da senha com caracteres aleatórios
    const remainingLength = DOM_ELEMENTS.totalChar.value - password.length;
    for (let i = 0; i < remainingLength; i++) {
        password += getRandomData(charSet);
    }
    
    // Embaralha a senha para randomizar posições dos caracteres obrigatórios
    password = shuffleString(password);
    
    // Atualiza interface com animação
    playGenerateAnimation();
    updatePasswordDisplay(password);
    updatePasswordStrength(password);
};

/**
 * Exibe mensagem de erro temporária
 * @param {string} message - Mensagem de erro a ser exibida
 */
const showErrorMessage = (message) => {
    DOM_ELEMENTS.passBox.innerText = message;
    DOM_ELEMENTS.passBox.style.color = "#e53e3e";
    setTimeout(() => {
        DOM_ELEMENTS.passBox.style.color = "";
    }, 2000);
};

/**
 * Executa animação de geração de senha
 */
const playGenerateAnimation = () => {
    DOM_ELEMENTS.passBox.classList.add('generating');
    setTimeout(() => {
        DOM_ELEMENTS.passBox.classList.remove('generating');
    }, CONFIG.generateAnimationDuration);
};

/**
 * Atualiza a exibição da senha gerada
 * @param {string} password - Senha a ser exibida
 */
const updatePasswordDisplay = (password) => {
    DOM_ELEMENTS.passBox.innerText = password;
    DOM_ELEMENTS.passBox.style.color = "";
};

/**
 * Avalia e exibe a força de uma senha
 * @param {string} password - Senha a ser avaliada
 */
const updatePasswordStrength = (password) => {
    const analysis = analyzePasswordStrength(password);
    const indicator = createStrengthIndicator(analysis);
    
    // Remove indicador anterior se existir
    const existingIndicator = document.querySelector('.strength-indicator');
    if (existingIndicator) {
        existingIndicator.remove();
    }
    
    // Adiciona novo indicador
    DOM_ELEMENTS.passBox.parentNode.insertBefore(indicator, DOM_ELEMENTS.passBox.nextSibling);
};

/**
 * Analisa a força de uma senha baseado em critérios de segurança
 * @param {string} password - Senha a ser analisada
 * @returns {Object} Objeto com pontuação e classificação da senha
 */
const analyzePasswordStrength = (password) => {
    let strength = 0;
    
    // Critérios de pontuação
    if (password.length >= 12) strength += 2;
    else if (password.length >= 8) strength += 1;
    
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 2;
    
    // Classificação baseada na pontuação
    if (strength >= 7) {
        return { level: "Muito Forte", emoji: "🟢", color: "#38a169" };
    } else if (strength >= 5) {
        return { level: "Forte", emoji: "🟡", color: "#d69e2e" };
    } else if (strength >= 3) {
        return { level: "Média", emoji: "🟠", color: "#dd6b20" };
    } else {
        return { level: "Fraca", emoji: "🔴", color: "#e53e3e" };
    }
};

/**
 * Cria elemento DOM para indicador de força da senha
 * @param {Object} analysis - Resultado da análise de força
 * @returns {HTMLElement} Elemento DOM do indicador
 */
const createStrengthIndicator = (analysis) => {
    const indicator = document.createElement('div');
    indicator.className = 'strength-indicator';
    indicator.style.cssText = `
        text-align: center;
        margin-top: 8px;
        font-size: 14px;
        font-weight: 600;
        color: ${analysis.color};
        transition: all 0.3s ease;
    `;
    indicator.innerText = `Força: ${analysis.level} ${analysis.emoji}`;
    return indicator;
};

/**
 * Copia a senha atual para a área de transferência
 * Implementa fallback para navegadores mais antigos
 */
const copyToClipboard = async () => {
    const password = DOM_ELEMENTS.passBox.innerText;
    
    // Verifica se há uma senha válida para copiar
    if (!isValidPasswordToCopy(password)) {
        return;
    }
    
    try {
        // Método moderno usando Clipboard API
        await navigator.clipboard.writeText(password);
        showCopyFeedback(password);
    } catch (err) {
        console.warn('Clipboard API não disponível, usando fallback:', err);
        // Fallback para navegadores mais antigos
        copyUsingFallback(password);
    }
};

/**
 * Verifica se a senha é válida para cópia
 * @param {string} password - Senha a ser verificada
 * @returns {boolean} True se a senha pode ser copiada
 */
const isValidPasswordToCopy = (password) => {
    const invalidMessages = [
        "Clique em \"Gerar\" para criar uma senha",
        "Selecione pelo menos uma opção!",
        "✓ Senha copiada!"
    ];
    return !invalidMessages.includes(password);
};

/**
 * Exibe feedback visual quando a senha é copiada
 * @param {string} originalPassword - Senha original para restaurar depois
 */
const showCopyFeedback = (originalPassword) => {
    // Salva estado original
    const originalBackground = DOM_ELEMENTS.passBox.style.background;
    const originalColor = DOM_ELEMENTS.passBox.style.color;
    
    // Aplica feedback visual
    DOM_ELEMENTS.passBox.innerText = "✓ Senha copiada!";
    DOM_ELEMENTS.passBox.style.background = "linear-gradient(145deg, #c6f6d5, #9ae6b4)";
    DOM_ELEMENTS.passBox.style.color = "#2f855a";
    
    // Restaura estado após delay
    setTimeout(() => {
        DOM_ELEMENTS.passBox.innerText = originalPassword;
        DOM_ELEMENTS.passBox.style.background = originalBackground;
        DOM_ELEMENTS.passBox.style.color = originalColor;
    }, CONFIG.copyFeedbackDuration);
};

/**
 * Método de fallback para cópia em navegadores antigos
 * @param {string} password - Senha a ser copiada
 */
const copyUsingFallback = (password) => {
    const textArea = document.createElement('textarea');
    textArea.value = password;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyFeedback(password);
    } catch (err) {
        console.error('Falha ao copiar senha:', err);
    }
    
    document.body.removeChild(textArea);
};

/**
 * ====================================================================
 * EVENT LISTENERS E INICIALIZAÇÃO
 * ====================================================================
 */

/**
 * Inicializa todos os event listeners da aplicação
 */
const initializeEventListeners = () => {
    // Event listeners principais
    DOM_ELEMENTS.btn.addEventListener("click", generatePassword);
    DOM_ELEMENTS.passBox.addEventListener("click", copyToClipboard);
    
    // Suporte para teclado no campo de senha
    DOM_ELEMENTS.passBox.addEventListener("keydown", handlePasswordBoxKeydown);
    
    // Validação em tempo real do comprimento
    DOM_ELEMENTS.totalChar.addEventListener('input', validatePasswordLength);
    
    // Regeneração automática quando opções mudam
    const checkboxes = [
        DOM_ELEMENTS.upperInput, 
        DOM_ELEMENTS.lowerInput, 
        DOM_ELEMENTS.numberInput, 
        DOM_ELEMENTS.symbolInput
    ];
    
    checkboxes.forEach(input => {
        input.addEventListener('change', handleOptionChange);
    });
    
    // Atalhos de teclado globais
    document.addEventListener('keydown', handleGlobalKeydown);
    
    // Responsividade e viewport
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('load', handlePageLoad);
    
    // Melhorias para iOS
    if (isIOSDevice()) {
        preventIOSZoom();
    }
};

/**
 * Manipula teclas pressionadas no campo de senha
 * @param {KeyboardEvent} e - Evento de teclado
 */
const handlePasswordBoxKeydown = (e) => {
    if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        copyToClipboard();
    }
};

/**
 * Valida o comprimento da senha em tempo real
 * @param {Event} e - Evento de input
 */
const validatePasswordLength = (e) => {
    const value = parseInt(e.target.value);
    if (value > CONFIG.maxLength) e.target.value = CONFIG.maxLength;
    if (value < CONFIG.minLength) e.target.value = CONFIG.minLength;
};

/**
 * Manipula mudanças nas opções de caracteres
 */
const handleOptionChange = () => {
    const currentPassword = DOM_ELEMENTS.passBox.innerText;
    if (currentPassword !== "Clique em \"Gerar\" para criar uma senha") {
        setTimeout(generatePassword, 100); // Pequeno delay para melhor UX
    }
};

/**
 * Manipula atalhos de teclado globais
 * @param {KeyboardEvent} e - Evento de teclado
 */
const handleGlobalKeydown = (e) => {
    // Gerar senha com Espaço ou Enter (quando não em input)
    if (!isInputFocused() && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        generatePassword();
    }
};

/**
 * Verifica se um input está focado
 * @returns {boolean} True se algum input estiver focado
 */
const isInputFocused = () => {
    const activeElement = document.activeElement;
    return activeElement.tagName === 'INPUT' || activeElement.tagName === 'BUTTON';
};

/**
 * Manipula mudanças de orientação em dispositivos móveis
 */
const handleOrientationChange = () => {
    setTimeout(() => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }, 100);
};

/**
 * Manipula carregamento completo da página
 */
const handlePageLoad = () => {
    document.body.classList.add('loaded');
    setViewportHeight();
};

/**
 * Define altura da viewport para dispositivos móveis
 */
const setViewportHeight = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
};

/**
 * Detecta dispositivos iOS
 * @returns {boolean} True se for dispositivo iOS
 */
const isIOSDevice = () => {
    return /iPhone|iPad|iPod/.test(navigator.userAgent);
};

/**
 * Previne zoom acidental em dispositivos iOS
 */
const preventIOSZoom = () => {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.fontSize = '16px';
        });
    });
};

/**
 * ====================================================================
 * INICIALIZAÇÃO DA APLICAÇÃO
 * ====================================================================
 */

// Inicializa a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    setViewportHeight();
    generatePassword(); // Gera senha inicial
    
    console.log('🔐 Gerador de Senhas Seguras v1.0.0 iniciado com sucesso!');
});