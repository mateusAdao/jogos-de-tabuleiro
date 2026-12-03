const lista = document.querySelector('#lista-jogos');
const resumo = document.querySelector('#resumo');
const mensagemVazia = document.querySelector('#mensagem-vazia');
const filtros = document.querySelector('#filtros');
const selectCategoria = document.querySelector('#categoria');
const modelo = document.querySelector('#tpl-jogo');

let jogos = [];
const favoritos = new Set(JSON.parse(localStorage.getItem('jogos_favoritos') ?? '[]'));

async function carregarCatalogo() {
  try {
    const resposta = await fetch('dados.json');
    if (!resposta.ok) {
      throw new Error(`HTTP ${resposta.status}`);
    }
    jogos = await resposta.json();
    preencherCategorias(jogos);
    atualizarTela();
  } catch (erro) {
    resumo.textContent = `Não foi possível carregar o catálogo no momento (${erro.message}).`;
  }
}

function preencherCategorias(listaJogos) {
  const categoriasUnicas = [...new Set(listaJogos.map((j) => j.categoria))].toSorted();
  for (const cat of categoriasUnicas) {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    selectCategoria.append(option);
  }
}

function criarCartao(jogo) {
  const cartao = modelo.content.firstElementChild.cloneNode(true);
  cartao.dataset.id = jogo.id;
  cartao.dataset.cooperativo = jogo.cooperativo;

  cartao.querySelector('.nome').textContent = jogo.nome;
  cartao.querySelector('.info-principal').textContent = `${jogo.categoria} · ${jogo.jogadores.min} a ${jogo.jogadores.max} jogadores`;
  
  const tipo = jogo.cooperativo ? 'Cooperativo' : 'Competitivo';
  cartao.querySelector('.detalhes').textContent = `Duração: ${jogo.duracaoMin} min · Preço médio: R$ ${jogo.precoMedio.toFixed(2).replace('.', ',')} · ${tipo}`;
  cartao.querySelector('.mecanicas').textContent = `Mecânicas: ${jogo.mecanicas.join(', ')}`;

  const botao = cartao.querySelector('.btn-fav');
  const ehFavorito = favoritos.has(jogo.id);
  botao.setAttribute('aria-pressed', String(ehFavorito));
  botao.textContent = ehFavorito ? '★ Favorito' : '☆ Favoritar';

  return cartao;
}

function atualizarTela() {
  const dados = new FormData(filtros);
  const termo = dados.get('busca').trim().toLowerCase();
  const categoriaEscolhida = dados.get('categoria');
  const ordem = dados.get('ordem');
  const apenasCoop = dados.has('soCooperativos');

  const visiveis = jogos
    .filter((j) => {
      const textoBusca = `${j.nome} ${j.mecanicas.join(' ')}`.toLowerCase();
      return textoBusca.includes(termo);
    })
    .filter((j) => !categoriaEscolhida || j.categoria === categoriaEscolhida)
    .filter((j) => !apenasCoop || j.cooperativo)
    .toSorted((a, b) => {
      if (ordem === 'duracao') return a.duracaoMin - b.duracaoMin;
      if (ordem === 'preco') return a.precoMedio - b.precoMedio;
      return a.nome.localeCompare(b.nome);
    });

  lista.replaceChildren(...visiveis.map(criarCartao));

  if (visiveis.length === 0) {
    mensagemVazia.hidden = false;
    resumo.textContent = '0 jogos exibidos.';
    return;
  }

  mensagemVazia.hidden = true;
  const somaDuracao = visiveis.reduce((acc, j) => acc + j.duracaoMin, 0);
  const mediaDuracao = Math.round(somaDuracao / visiveis.length);
  const mediaPreco = (visiveis.reduce((acc, j) => acc + j.precoMedio, 0) / visiveis.length)
    .toFixed(2)
    .replace('.', ',');

  resumo.textContent = `${visiveis.length} jogo(s) encontrado(s) · Duração média: ${mediaDuracao} min · Preço médio: R$ ${mediaPreco}`;
}

lista.addEventListener('click', (evento) => {
  const botao = evento.target.closest('.btn-fav');
  if (!botao) return;

  const id = Number(botao.closest('.cartao-jogo').dataset.id);
  if (favoritos.has(id)) {
    favoritos.delete(id);
  } else {
    favoritos.add(id);
  }

  localStorage.setItem('jogos_favoritos', JSON.stringify([...favoritos]));
  atualizarTela();
});

filtros.addEventListener('input', atualizarTela);
filtros.addEventListener('change', atualizarTela);

carregarCatalogo();