
// ======================================
// BIBLIOTECA ESCOLAR ONLINE
// Catálogo público de livros
// ======================================

// Localiza os elementos da página
const campoTermo = document.getElementById('termo');
const botaoBuscar = document.getElementById('buscar');
const botaoLimpar = document.getElementById('limpar');
const listaLivros = document.getElementById('lista-livros');
const mensagem = document.getElementById('mensagem');

// Protege os textos antes de mostrar no HTML
function seguro(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[caractere]));
}

// Cria um cartão para cada livro
function criarCartao(livro) {
    const cartao = document.createElement('article');
    cartao.className = 'livro-card';

    const disponiveis = Number(livro.available_copies) || 0;
    const total = Number(livro.total_copies) || 0;
    const temDisponivel = disponiveis > 0;

    cartao.innerHTML = `
        <div class="capa-livro">
            <span class="capa-icone">📖</span>
            <span class="capa-texto">BIBLIOTECA ESCOLAR</span>
        </div>

        <div class="conteudo-livro">
            <span class="categoria-livro">
                ${seguro(livro.subject_name || 'Geral')}
            </span>

            <h3>${seguro(livro.title || 'Livro sem título')}</h3>

            <p class="autor-livro">
                ✍️ ${seguro(livro.author_name || 'Autor não informado')}
            </p>

            <p class="descricao-livro">
                ${seguro(
                    livro.description ||
                    'Conheça esta obra disponível em nosso acervo.'
                )}
            </p>

            <p class="ano-livro">
                📅 ${seguro(livro.publication_year || 'Ano não informado')}
            </p>

            <div class="disponibilidade">
                <span class="${temDisponivel ? 'disponivel' : 'indisponivel'}">
                    ${temDisponivel ? '● Disponível' : '● Indisponível'}
                </span>

                <strong>
                    ${disponiveis} de ${total} exemplar(es)
                </strong>
            </div>
        </div>
    `;

    return cartao;
}

// Busca os livros no Supabase
async function carregarCatalogo(termo = '') {
    mensagem.textContent = 'Carregando livros...';
    listaLivros.innerHTML = '';

    try {
        const { data, error } = await db.rpc('catalogo_publico', {
            p_termo: termo
        });

        if (error) {
            console.error('Erro do Supabase:', error);
            mensagem.textContent =
                'Não foi possível carregar o catálogo: ' + error.message;
            return;
        }

        if (!data || data.length === 0) {
            mensagem.textContent = 'Nenhum livro encontrado.';
            listaLivros.innerHTML = `
                <div class="vazio">
                    <h3>📚 Nenhum livro encontrado</h3>
                    <p>Tente pesquisar por outro título, autor ou assunto.</p>
                </div>
            `;
            return;
        }

        mensagem.textContent =
            `${data.length} livro(s) encontrado(s).`;

        data.forEach(livro => {
            const cartao = criarCartao(livro);
            listaLivros.appendChild(cartao);
        });

    } catch (erro) {
        console.error('Erro ao carregar catálogo:', erro);

        mensagem.textContent =
            'Erro de conexão. Verifique sua internet e tente novamente.';
    }
}

// Botão de pesquisa
botaoBuscar.addEventListener('click', () => {
    carregarCatalogo(campoTermo.value.trim());
});

// Botão para limpar a pesquisa
botaoLimpar.addEventListener('click', () => {
    campoTermo.value = '';
    carregarCatalogo();
});

// Pesquisa ao apertar Enter
campoTermo.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') {
        carregarCatalogo(campoTermo.value.trim());
    }
});

// Carrega os livros quando a página abre
carregarCatalogo();
