document.addEventListener('DOMContentLoaded', () => {

    const API_URL = 'https://dragonball-api.com/api/characters';
    const API_PLANETS_URL = 'https://dragonball-api.com/api/planets';
    const container = document.getElementById('cards-container');
    const indicadorScroll = document.getElementById('indicador-scroll');
    const totalPersonagensEl = document.getElementById('total-personagens');
    const totalTransformacoesEl = document.getElementById('total-transformacoes');
    const totalPlanetasEl = document.getElementById('total-planetas');
    const btnComparar = document.getElementById('btn-comparar');
    const popupOverlay = document.getElementById('popup-comparacao');
    const popupCardsContainer = document.getElementById('popup-cards-container');
    const btnFecharPopup = document.getElementById('fechar-popup');

    const personagensPermitidos = ['Goku', 'Vegeta', 'Piccolo', 'Gohan', 'Trunks', 'Cell', 'Majin Buu', 'Freeza'];

    const imagensPersonalizadas = {
        'Goku': {
            normal: 'https://static.wikia.nocookie.net/dragonball/images/b/ba/Goku_anime_profile.png/revision/latest?cb=20250723190513',
            transformado: 'https://i.pinimg.com/736x/15/6f/2c/156f2c1a37cdd0a99571265415ae0e1d.jpg'
        },
        'Vegeta': {
            normal: null,
            transformado: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFPbwMG4fABIAdeSWyJmorLVQ3c3fEaNN6Hw&s'
        },
        'Piccolo': {
            normal: null,
            transformado: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNYVQsdelUwdykkuHpMHeMW2h_EGxGgUOW6w&s'
        },
        'Gohan': {
            normal: null,
            transformado: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1QjRmRxeJBcZpb63ndAeBO-wuccm9kF-Gkw&s'
        },
        'Trunks': {
            normal: 'https://i.pinimg.com/736x/9f/26/6f/9f266f05b5fd8c18d7d170708adf0e47.jpg',
            transformado: 'https://i.pinimg.com/736x/8f/3d/05/8f3d05cf02ce2838841ed59548836d33.jpg'
        },
        'Cell': {
            normal: 'https://static.wikia.nocookie.net/super-poderes/images/5/5d/Render_cell_imperfetto_by_renderdragonball-d4r0pi1.png/revision/latest?cb=20170428004702&path-prefix=pt-br',
            transformado: 'https://i.pinimg.com/736x/fb/8b/0f/fb8b0fc731284155a3fc400ebf803709.jpg'
        },
        'Majin Buu': {
            normal: 'https://static.wikia.nocookie.net/liberproeliis/images/d/d8/Majin_buu_2.png/revision/latest?cb=20161101181203&path-prefix=pt-br',
            transformado: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8jomGSoUzlDIhr9tDL8cMJqJDlV038D22VA&s'
        },
        'Freeza': {
            normal: 'https://static.wikia.nocookie.net/liga-da-zueira-oficial/images/0/06/Frisbi_primeira_forma.png/revision/latest?cb=20240622213006&path-prefix=pt-br',
            transformado: 'https://i.pinimg.com/736x/4f/00/b0/4f00b053c804b5b5815998e5080484ab.jpg'
        }
    };

    const dadosFixos = {
        'Goku': {
            raca: 'Saiyajin',
            afiliacao: 'Guerreiros Z',
            planeta: 'Vegeta (destruido)',
            kiBase: '60.000.000',
            transformacoes: [
                'Super Saiyajin: 3B',
                'Super Saiyajin Blue: 50B',
                'Ultra Instinct: 200B+'
            ],
            papel: 'Referencia maxima de evolucao'
        },
        'Vegeta': {
            raca: 'Saiyajin',
            afiliacao: 'Guerreiros Z',
            planeta: 'Vegeta',
            kiBase: '54.000.000',
            transformacoes: [
                'Super Saiyajin: 2.7B',
                'Blue Evolution: 55B',
                'Ultra Ego: 180B+'
            ],
            papel: 'Rival direto do Goku'
        },
        'Piccolo': {
            raca: 'Namekuseijin',
            afiliacao: 'Guerreiros Z',
            planeta: 'Namekusei',
            kiBase: '2.000.000',
            transformacoes: [
                'Forma Potencial Liberado: 500M',
                'Orange Piccolo: 10B'
            ],
            papel: 'Estrategista + suporte poderoso'
        },
        'Gohan': {
            raca: 'Meio Saiyajin',
            afiliacao: 'Guerreiros Z',
            planeta: 'Terra',
            kiBase: '45.000.000',
            transformacoes: [
                'Super Saiyajin 2: 5B',
                'Ultimate: 20B',
                'Beast: 250B+'
            ],
            papel: 'Maior potencial bruto'
        },
        'Trunks': {
            raca: 'Saiyajin (meio humano)',
            afiliacao: 'Guerreiros Z',
            planeta: 'Terra',
            kiBase: '30.000.000',
            transformacoes: [
                'Super Saiyajin: 1.5B',
                'Super Saiyajin 2: 4B',
                'Super Saiyajin Rage: 25B'
            ],
            papel: 'Guerreiro do futuro / suporte ofensivo'
        },
        'Cell': {
            raca: 'Bio-Androide',
            afiliacao: 'Independente',
            planeta: 'Terra',
            kiBase: '80.000.000',
            transformacoes: [
                'Forma Imperfeita: 500M',
                'Forma Semi-Perfeita: 2B',
                'Forma Perfeita: 15B',
                'Super Perfect Cell: 30B'
            ],
            papel: 'Vilao estrategico com regeneracao'
        },
        'Majin Buu': {
            raca: 'Majin',
            afiliacao: 'Variavel',
            planeta: 'Desconhecido',
            kiBase: '70.000.000',
            transformacoes: [
                'Fat Boo: 8B',
                'Super Boo: 25B',
                'Buuhan (Gohan absorvido): 60B',
                'Kid Boo: 35B'
            ],
            papel: 'Caos puro / regeneracao extrema'
        },
        'Freeza': {
            raca: 'Alienigena (Raca do Freeza)',
            afiliacao: 'Imperio Freeza',
            planeta: 'Desconhecido',
            kiBase: '60.000.000',
            transformacoes: [
                'Forma Final (Namek): 10B',
                'Golden Freeza: 70B',
                'Black Freeza: 300B+'
            ],
            papel: 'Tirano galactico / evolucao absurda'
        }
    };

    const personagensFake = {
        'Cell': {
            id: 1001,
            name: 'Cell',
            image: 'https://static.wikia.nocookie.net/super-poderes/images/5/5d/Render_cell_imperfetto_by_renderdragonball-d4r0pi1.png/revision/latest?cb=20170428004702&path-prefix=pt-br',
            race: 'Bio-Androide',
            gender: 'Male',
            ki: '80.000.000',
            maxKi: '30B',
            affiliation: 'Independente',
            originPlanet: 'Terra',
            transformations: [
                { name: 'Forma Perfeita', image: 'https://i.pinimg.com/736x/fb/8b/0f/fb8b0fc731284155a3fc400ebf803709.jpg' }
            ]
        },
        'Majin Buu': {
            id: 1002,
            name: 'Majin Buu',
            image: 'https://static.wikia.nocookie.net/liberproeliis/images/d/d8/Majin_buu_2.png/revision/latest?cb=20161101181203&path-prefix=pt-br',
            race: 'Majin',
            gender: 'Male',
            ki: '70.000.000',
            maxKi: '60B',
            affiliation: 'Variavel',
            originPlanet: 'Desconhecido',
            transformations: [
                { name: 'Super Boo', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8jomGSoUzlDIhr9tDL8cMJqJDlV038D22VA&s' }
            ]
        },
        'Freeza': {
            id: 1003,
            name: 'Freeza',
            image: 'https://static.wikia.nocookie.net/liga-da-zueira-oficial/images/0/06/Frisbi_primeira_forma.png/revision/latest?cb=20240622213006&path-prefix=pt-br',
            race: 'Alienigena (Raca do Freeza)',
            gender: 'Male',
            ki: '60.000.000',
            maxKi: '300B+',
            affiliation: 'Imperio Freeza',
            originPlanet: 'Desconhecido',
            transformations: [
                { name: 'Golden Freeza', image: 'https://i.pinimg.com/736x/4f/00/b0/4f00b053c804b5b5815998e5080484ab.jpg' }
            ]
        },
        'Trunks': {
            id: 999,
            name: 'Trunks',
            image: 'https://i.pinimg.com/736x/9f/26/6f/9f266f05b5fd8c18d7d170708adf0e47.jpg',
            race: 'Saiyajin (meio humano)',
            gender: 'Male',
            ki: '30.000.000',
            maxKi: '25B',
            affiliation: 'Guerreiros Z',
            originPlanet: 'Terra',
            transformations: [
                { name: 'Super Saiyajin', image: 'https://i.pinimg.com/736x/8f/3d/05/8f3d05cf02ce2838841ed59548836d33.jpg' }
            ]
        }
    };

    let todosPersonagens = [];
    let favoritos = new Set();

    const favoritosSalvos = localStorage.getItem('favoritos');
    if (favoritosSalvos) {
        favoritos = new Set(JSON.parse(favoritosSalvos));
    }

    function salvarFavoritos() {
        localStorage.setItem('favoritos', JSON.stringify([...favoritos]));
    }

    function alternarFavorito(id) {
        if (favoritos.has(id)) {
            favoritos.delete(id);
        } else {
            favoritos.add(id);
        }
        salvarFavoritos();
        atualizarBotoesFavorito();
    }

    function atualizarBotoesFavorito() {
        document.querySelectorAll('.btn-favorito').forEach(btn => {
            const id = parseInt(btn.dataset.id);
            if (favoritos.has(id)) {
                btn.classList.add('ativo');
                btn.innerHTML = '&#x2764;';
            } else {
                btn.classList.remove('ativo');
                btn.innerHTML = '&#x2661;';
            }
        });
    }

    function obterImagemNormal(personagem) {
        if (imagensPersonalizadas[personagem.name] && imagensPersonalizadas[personagem.name].normal) {
            return imagensPersonalizadas[personagem.name].normal;
        }
        return personagem.image;
    }

    function obterImagemTransformacao(personagem) {
        if (imagensPersonalizadas[personagem.name] && imagensPersonalizadas[personagem.name].transformado) {
            return imagensPersonalizadas[personagem.name].transformado;
        }
        if (personagem.transformations && personagem.transformations.length > 0) {
            return personagem.transformations[0].image;
        }
        return personagem.image;
    }

    async function carregarPersonagens() {
        try {
            const resposta = await fetch(API_URL);

            if (!resposta.ok) {
                throw new Error(`Erro na requisicao: ${resposta.status}`);
            }

            const dados = await resposta.json();

            if (Array.isArray(dados)) {
                todosPersonagens = dados;
            } else if (dados.items) {
                todosPersonagens = dados.items;
            } else if (dados.characters) {
                todosPersonagens = dados.characters;
            }

            const personagensFiltrados = personagensPermitidos
                .map(nome => {
                    const encontrado = todosPersonagens.find(p => p.name === nome);
                    if (!encontrado && personagensFake[nome]) {
                        return personagensFake[nome];
                    }
                    return encontrado;
                })
                .filter(p => p);

            todosPersonagens = personagensFiltrados;
            criarCards(personagensFiltrados);
            atualizarContadores();

            window.addEventListener('scroll', () => {
                if (indicadorScroll) {
                    const scrollTop = window.scrollY;
                    const windowHeight = window.innerHeight;
                    const documentHeight = document.documentElement.scrollHeight;
                    
                    if (scrollTop + windowHeight >= documentHeight - 100) {
                        indicadorScroll.style.opacity = '0';
                        setTimeout(() => {
                            indicadorScroll.style.display = 'none';
                        }, 500);
                    } else {
                        indicadorScroll.style.opacity = '1';
                        indicadorScroll.style.display = 'block';
                    }
                }
            });

        } catch (erro) {
            const personagensFakeList = personagensPermitidos.map(nome => {
                const encontrado = todosPersonagens.find(p => p.name === nome);
                if (!encontrado && personagensFake[nome]) {
                    return personagensFake[nome];
                }
                return encontrado;
            }).filter(p => p);

            todosPersonagens = personagensFakeList;
            criarCards(personagensFakeList);
            atualizarContadores();
            console.error('Erro ao carregar API, usando dados locais:', erro);
        }
    }

    async function carregarPlanetas() {
        try {
            const resposta = await fetch(API_PLANETS_URL);
            if (resposta.ok) {
                const dados = await resposta.json();
                let planetas = [];
                if (Array.isArray(dados)) {
                    planetas = dados;
                } else if (dados.items) {
                    planetas = dados.items;
                } else if (dados.planets) {
                    planetas = dados.planets;
                }
                totalPlanetasEl.textContent = planetas.length;
            }
        } catch (erro) {
            totalPlanetasEl.textContent = '10';
        }
    }

    function atualizarContadores() {
        totalPersonagensEl.textContent = '8';

        let totalTransf = 0;
        Object.values(dadosFixos).forEach(d => {
            totalTransf += d.transformacoes.length;
        });
        totalTransformacoesEl.textContent = totalTransf;

        carregarPlanetas();
    }

    function criarCards(personagens) {
        container.innerHTML = '';

        const ordem = ['Goku', 'Vegeta', 'Piccolo', 'Gohan', 'Trunks', 'Cell', 'Majin Buu', 'Freeza'];
        
        const personagensOrdenados = ordem.map(nome => 
            personagens.find(p => p.name === nome)
        ).filter(p => p);

        personagensOrdenados.forEach(personagem => {
            const dados = dadosFixos[personagem.name] || null;
            if (!dados) return;

            const card = document.createElement('div');
            card.classList.add('card');

            const imagemContainer = document.createElement('div');
            imagemContainer.classList.add('card-imagem-container');

            const imagemNormal = document.createElement('img');
            imagemNormal.classList.add('card-imagem-normal');
            imagemNormal.src = obterImagemNormal(personagem);
            imagemNormal.alt = personagem.name;
            imagemNormal.loading = 'lazy';

            const imagemTransformacao = document.createElement('img');
            imagemTransformacao.classList.add('card-imagem-transformacao');
            imagemTransformacao.src = obterImagemTransformacao(personagem);
            imagemTransformacao.alt = personagem.name + ' Transformado';
            imagemTransformacao.loading = 'lazy';

            imagemContainer.appendChild(imagemNormal);
            imagemContainer.appendChild(imagemTransformacao);

            const btnFavorito = document.createElement('button');
            btnFavorito.classList.add('btn-favorito');
            btnFavorito.dataset.id = personagem.id;
            btnFavorito.innerHTML = '&#x2661;';
            btnFavorito.title = 'Adicionar aos favoritos';
            btnFavorito.addEventListener('click', (e) => {
                e.stopPropagation();
                alternarFavorito(personagem.id);
            });

            card.appendChild(imagemContainer);
            card.appendChild(btnFavorito);

            const infoCard = document.createElement('div');
            infoCard.classList.add('card-info');

            const nome = document.createElement('h2');
            nome.textContent = personagem.name;

            const racaLinha = document.createElement('p');
            racaLinha.classList.add('info-linha');
            racaLinha.innerHTML = `<span class="info-label">Raca:</span> ${dados.raca}`;

            const afiliacaoLinha = document.createElement('p');
            afiliacaoLinha.classList.add('info-linha');
            afiliacaoLinha.innerHTML = `<span class="info-label">Afiliacao:</span> ${dados.afiliacao}`;

            const planetaLinha = document.createElement('p');
            planetaLinha.classList.add('info-linha');
            planetaLinha.innerHTML = `<span class="info-label">Planeta:</span> ${dados.planeta}`;

            const kiBaseLinha = document.createElement('p');
            kiBaseLinha.classList.add('ki-value');
            kiBaseLinha.textContent = `KI Base: ${dados.kiBase}`;

            const transfContainer = document.createElement('div');
            transfContainer.classList.add('transformacoes');
            const transfTitulo = document.createElement('p');
            transfTitulo.classList.add('info-label');
            transfTitulo.style.marginBottom = '5px';
            transfTitulo.textContent = 'Transformacoes:';
            transfContainer.appendChild(transfTitulo);

            dados.transformacoes.forEach(t => {
                const transfItem = document.createElement('p');
                transfItem.classList.add('transformacoes-item');
                transfItem.textContent = t;
                transfContainer.appendChild(transfItem);
            });

            const papelLinha = document.createElement('p');
            papelLinha.classList.add('papel');
            papelLinha.textContent = '👉 Papel: ' + dados.papel;

            infoCard.appendChild(nome);
            infoCard.appendChild(racaLinha);
            infoCard.appendChild(afiliacaoLinha);
            infoCard.appendChild(planetaLinha);
            infoCard.appendChild(kiBaseLinha);
            infoCard.appendChild(transfContainer);
            infoCard.appendChild(papelLinha);

            card.appendChild(infoCard);

            container.appendChild(card);
        });

        atualizarBotoesFavorito();
    }

    function criarCardParaPopup(personagem) {
        const dados = dadosFixos[personagem.name] || null;
        if (!dados) return document.createElement('div');

        const card = document.createElement('div');
        card.classList.add('card');

        const imagemContainer = document.createElement('div');
        imagemContainer.classList.add('card-imagem-container');

        const imagemNormal = document.createElement('img');
        imagemNormal.classList.add('card-imagem-normal');
        imagemNormal.src = obterImagemNormal(personagem);
        imagemNormal.alt = personagem.name;
        imagemNormal.loading = 'lazy';

        const imagemTransformacao = document.createElement('img');
        imagemTransformacao.classList.add('card-imagem-transformacao');
        imagemTransformacao.src = obterImagemTransformacao(personagem);
        imagemTransformacao.alt = personagem.name + ' Transformado';
        imagemTransformacao.loading = 'lazy';

        imagemContainer.appendChild(imagemNormal);
        imagemContainer.appendChild(imagemTransformacao);

        card.appendChild(imagemContainer);

        const infoCard = document.createElement('div');
        infoCard.classList.add('card-info');

        const nome = document.createElement('h2');
        nome.textContent = personagem.name;

        const racaLinha = document.createElement('p');
        racaLinha.classList.add('info-linha');
        racaLinha.innerHTML = `<span class="info-label">Raca:</span> ${dados.raca}`;

        const afiliacaoLinha = document.createElement('p');
        afiliacaoLinha.classList.add('info-linha');
        afiliacaoLinha.innerHTML = `<span class="info-label">Afiliacao:</span> ${dados.afiliacao}`;

        const planetaLinha = document.createElement('p');
        planetaLinha.classList.add('info-linha');
        planetaLinha.innerHTML = `<span class="info-label">Planeta:</span> ${dados.planeta}`;

        const kiBaseLinha = document.createElement('p');
        kiBaseLinha.classList.add('ki-value');
        kiBaseLinha.textContent = `KI Base: ${dados.kiBase}`;

        const transfContainer = document.createElement('div');
        transfContainer.classList.add('transformacoes');
        const transfTitulo = document.createElement('p');
        transfTitulo.classList.add('info-label');
        transfTitulo.style.marginBottom = '5px';
        transfTitulo.textContent = 'Transformacoes:';
        transfContainer.appendChild(transfTitulo);

        dados.transformacoes.forEach(t => {
            const transfItem = document.createElement('p');
            transfItem.classList.add('transformacoes-item');
            transfItem.textContent = t;
            transfContainer.appendChild(transfItem);
        });

        const papelLinha = document.createElement('p');
        papelLinha.classList.add('papel');
        papelLinha.textContent = '👉 Papel: ' + dados.papel;

        infoCard.appendChild(nome);
        infoCard.appendChild(racaLinha);
        infoCard.appendChild(afiliacaoLinha);
        infoCard.appendChild(planetaLinha);
        infoCard.appendChild(kiBaseLinha);
        infoCard.appendChild(transfContainer);
        infoCard.appendChild(papelLinha);

        card.appendChild(infoCard);

        return card;
    }

    function abrirPopupComparacao() {
        const personagensFavoritos = todosPersonagens.filter(p => favoritos.has(p.id));

        const ordenados = personagensFavoritos.sort((a, b) => {
            const dadosA = dadosFixos[a.name];
            const dadosB = dadosFixos[b.name];
            const kiA = dadosA ? parseFloat(dadosA.kiBase.replace(/\./g, '').replace(',', '.')) : 0;
            const kiB = dadosB ? parseFloat(dadosB.kiBase.replace(/\./g, '').replace(',', '.')) : 0;
            return kiB - kiA;
        });

        popupCardsContainer.innerHTML = '';

        if (ordenados.length === 0) {
            popupCardsContainer.innerHTML = '<p class="popup-vazio">Nenhum personagem favoritado ainda. Favorite os personagens clicando no coração!</p>';
        } else {
            ordenados.forEach(personagem => {
                const card = criarCardParaPopup(personagem);
                popupCardsContainer.appendChild(card);
            });
        }

        popupOverlay.classList.add('visivel');
    }

    function fecharPopupComparacao() {
        popupOverlay.classList.remove('visivel');
    }

    btnComparar.addEventListener('click', abrirPopupComparacao);
    btnFecharPopup.addEventListener('click', fecharPopupComparacao);

    popupOverlay.addEventListener('click', (e) => {
        if (e.target === popupOverlay) {
            fecharPopupComparacao();
        }
    });

    if (indicadorScroll) {
        indicadorScroll.addEventListener('click', () => {
            window.scrollBy({ top: 500, behavior: 'smooth' });
        });
    }

    carregarPersonagens();
});