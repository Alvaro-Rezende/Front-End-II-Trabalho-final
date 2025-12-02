const API_URL = 'https://dummyjson.com/users';

// Carregar usuários ao iniciar [cite: 30]
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        // A API retorna { users: [...] }, pegamos apenas os primeiros 6 para não lotar a tela
        data.users.slice(0, 6).forEach(user => {
            // Mapeamento [cite: 32-38]
            addUserToDOM({
                nome: user.firstName,
                sobrenome: user.lastName,
                email: user.email,
                idade: user.age,
                foto: user.image
            });
        });
    } catch (error) {
        console.error("Erro na API:", error);
    }
});

// Manipular envio do formulário [cite: 91]
document.getElementById('userForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome');
    const sobrenome = document.getElementById('sobrenome');
    const email = document.getElementById('email');
    const idade = document.getElementById('idade');
    const foto = document.getElementById('foto');
    
    let isValid = true;

    // Validações 
    if (!Validators.text(nome.value)) { showError(nome, 'Nome deve ter entre 3 e 50 caracteres'); isValid = false; } else clearError(nome);
    if (!Validators.text(sobrenome.value)) { showError(sobrenome, 'Sobrenome deve ter entre 3 e 50 caracteres'); isValid = false; } else clearError(sobrenome);
    if (!Validators.email(email.value)) { showError(email, 'Email inválido'); isValid = false; } else clearError(email);
    if (!Validators.number(idade.value)) { showError(idade, 'Idade deve ser positiva e menor que 120'); isValid = false; } else clearError(idade);
    if (!Validators.url(foto.value)) { showError(foto, 'URL da foto inválida'); isValid = false; } else clearError(foto);

    if (isValid) {
        const newUser = {
            nome: nome.value,
            sobrenome: sobrenome.value,
            email: email.value,
            idade: idade.value,
            foto: foto.value || 'https://dummyjson.com/icon/user/128' // Fallback
        };
        addUserToDOM(newUser);
        e.target.reset();
        alert('Usuário adicionado com sucesso!');
    }
});

function addUserToDOM(user) {
    const container = document.getElementById('usersList');
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <img src="${user.foto}" alt="${user.nome}" onerror="this.src='https://dummyjson.com/icon/user/128'">
        <h3>${user.nome} ${user.sobrenome}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Idade:</strong> ${user.idade} anos</p>
        <button class="delete-btn" onclick="this.parentElement.remove()">Remover</button>
    `;
    // Funcionalidade de remoção [cite: 12]
    container.prepend(card);
}