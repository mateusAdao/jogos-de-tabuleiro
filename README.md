tema escolhido (32 · Jogos de tabuleiro).
site no github pages: https://mateusadao.github.io/jogos-de-tabuleiro/

print do validator.w3.org/nu:
<img width="1893" height="584" alt="image" src="https://github.com/user-attachments/assets/5ddd83cf-ff6b-4686-8af2-356dabb607b0" />
resumo:
criacao da pagina inicial sobre jogos de tabuleiro usando html semantico com header, nav, main, section, article, aside e footer. adicao de quatro jogos em destaque com imagens
e legendas, tabela comparativa acessivel, lista de dicas para iniciantes e formulario de contato. estilizacao basica com css externo, validacao sem erros no w3c e publicacao no github pages.

atividade 3 (catalogo dinamico em json):
adicao da pagina catalogo.html e do arquivo dados.json carregado via fetch com async/await. implementacao de renderizacao segura usando template e textContent, busca por texto, filtro dinamico por categoria, filtro de jogos cooperativos, ordenacao, resumo calculado com reduce e favoritos salvos no localStorage.

estrutura dos campos do dados.json:
- id (number): identificador unico de cada jogo.
- nome (string): titulo do jogo de tabuleiro.
- categoria (string): genero principal do jogo (ex: Estrategia, RPG, Familia, Cooperativo, Festa, Abstrato, Negociacao).
- duracaoMin (number): tempo medio de partida em minutos.
- precoMedio (number): valor medio estimado do jogo em reais.
- cooperativo (boolean): indica se os jogadores atuam em equipe contra o jogo (true) ou competem entre si (false).
- mecanicas (array de strings): lista com as principais mecanicas presentes no jogo.
- jogadores (object): objeto aninhado contendo os campos numericos "min" (quantidade minima) e "max" (quantidade maxima de participantes).