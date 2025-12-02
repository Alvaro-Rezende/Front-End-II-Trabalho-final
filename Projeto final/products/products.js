const API_URL = 'https://dummyjson.com/products';

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        
        data.products.slice(0, 6).forEach(prod => {
            // Mapeamento conforme PDF [cite: 42-49]
            addProductToDOM({
                titulo: prod.title,
                descricao: prod.description,
                marca: prod.brand || 'Genérico', // API as vezes não traz marca
                categoria: prod.category,
                preco: prod.price,
                foto: prod.thumbnail
            });
        });
    } catch (error) {
        console.error("Erro API:", error);
    }
});

document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Captura campos
    const titulo = document.getElementById('titulo');
    const descricao = document.getElementById('descricao');
    const marca = document.getElementById('marca');
    const categoria = document.getElementById('categoria');
    const preco = document.getElementById('preco');
    const foto = document.getElementById('foto');

    let isValid = true;

    // Validações 
    if (!Validators.text(titulo.value)) { showError(titulo, 'Título inválido (3-50 char)'); isValid = false; } else clearError(titulo);
    if (!Validators.text(descricao.value)) { showError(descricao, 'Descrição inválida (3-50 char)'); isValid = false; } else clearError(descricao);
    if (!Validators.text(marca.value)) { showError(marca, 'Marca inválida (3-50 char)'); isValid = false; } else clearError(marca);
    if (!Validators.text(categoria.value)) { showError(categoria, 'Categoria inválida (3-50 char)'); isValid = false; } else clearError(categoria);
    if (!Validators.number(preco.value)) { showError(preco, 'Preço deve ser > 0 e < 120'); isValid = false; } else clearError(preco);
    if (!Validators.url(foto.value)) { showError(foto, 'URL inválida'); isValid = false; } else clearError(foto);

    if (isValid) {
        addProductToDOM({
            titulo: titulo.value,
            descricao: descricao.value,
            marca: marca.value,
            categoria: categoria.value,
            preco: preco.value,
            foto: foto.value || 'https://placehold.co/200'
        });
        e.target.reset();
        alert('Produto cadastrado!');
    }
});

function addProductToDOM(prod) {
    const container = document.getElementById('productsList');
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <img src="${prod.foto}" alt="${prod.titulo}">
        <h3>${prod.titulo}</h3>
        <p><strong>Marca:</strong> ${prod.marca}</p>
        <p><strong>Categoria:</strong> ${prod.categoria}</p>
        <p style="color: green; font-weight: bold;">R$ ${parseFloat(prod.preco).toFixed(2)}</p>
        <p style="font-size: 0.9em; color: #666;">${prod.descricao.substring(0, 50)}...</p>
        <button class="delete-btn" onclick="this.parentElement.remove()">Remover</button>
    `;
    // Funcionalidade de remoção [cite: 15]
    container.prepend(card);
}