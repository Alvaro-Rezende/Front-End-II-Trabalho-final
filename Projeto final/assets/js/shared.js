const Validators = {
    // Texto: 3-50 caracteres, obrigatório
    text: (value) => value.trim().length >= 3 && value.trim().length <= 50,

    // Email: Regex para validação
    email: (value) => /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value),

    // Número: Positivo e menor que 120
    number: (value) => {
        const num = parseFloat(value);
        return !isNaN(num) && num > 0 && num < 120;
    },

    // URL: Opcional, mas se existir deve ser válida
    url: (value) => {
        if (!value) return true; // Opcional
        try { new URL(value); return true; } catch { return false; }
    }
};

// Exibe erro na tela
function showError(inputElement, message) {
    // CORREÇÃO AQUI: removido o espaço no nome da variável
    const errorSpecific = inputElement.nextElementSibling;
    
    // Verifica se o elemento existe e se tem a classe 'error' para evitar erros no console
    if(errorSpecific && errorSpecific.classList.contains('error')) {
        errorSpecific.innerText = message;
        errorSpecific.style.display = 'block';
    }
}

// Limpa erro
function clearError(inputElement) {
    const errorSpecific = inputElement.nextElementSibling;
    if(errorSpecific) {
        errorSpecific.style.display = 'none';
        errorSpecific.innerText = ''; // Boa prática: limpar o texto também
    }
}