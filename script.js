// Pequena animação extra para corações do rodapé
function animateFooterHearts() {
    const footerHearts = document.querySelectorAll('.footer-heart');
    footerHearts.forEach((heart, i) => {
        heart.style.animationDelay = `${i * 0.4}s`;
    });
}
animateFooterHearts();

// SPA: troca de conteúdo sem recarregar a página
document.addEventListener('DOMContentLoaded', function () {
    // Adiciona botão de coração no canto inferior direito
    const rainBtn = document.createElement('button');
    rainBtn.innerHTML = '💖';
    rainBtn.setAttribute('id', 'rain-btn');
    rainBtn.style.position = 'fixed';
    rainBtn.style.bottom = '24px';
    rainBtn.style.right = '24px';
    rainBtn.style.zIndex = '9999';
    rainBtn.style.background = 'linear-gradient(90deg, #ffb6d5 0%, #ffe6f0 100%)';
    rainBtn.style.border = 'none';
    rainBtn.style.borderRadius = '50%';
    rainBtn.style.width = '56px';
    rainBtn.style.height = '56px';
    rainBtn.style.fontSize = '2rem';
    rainBtn.style.boxShadow = '0 2px 12px #e6b3c9';
    rainBtn.style.cursor = 'pointer';
    rainBtn.style.display = 'flex';
    rainBtn.style.alignItems = 'center';
    rainBtn.style.justifyContent = 'center';
    rainBtn.style.transition = 'transform 0.2s';
    rainBtn.onmouseover = () => rainBtn.style.transform = 'scale(1.1)';
    rainBtn.onmouseout = () => rainBtn.style.transform = 'scale(1)';
    document.body.appendChild(rainBtn);

    // Função para chover corações
    function rainHearts() {
        let raining = true;
        const duration = 5000; // 5 segundos
        const hearts = [];
        const start = Date.now();
        function createHeart() {
            if (!raining) return;
            const heart = document.createElement('span');
            heart.innerHTML = '&#10084;'; // ícone Unicode coração
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '-40px';
            heart.style.fontSize = (Math.random() * 1.2 + 1.1) + 'rem';
            heart.style.color = '#d72660';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.transition = 'transform 5s linear, opacity 5s linear';
            heart.style.opacity = '0.85';
            document.body.appendChild(heart);
            hearts.push(heart);
            setTimeout(() => {
                heart.style.transform = `translateY(${window.innerHeight + 60}px)`;
                heart.style.opacity = '0.2';
            }, 50);
            setTimeout(() => {
                heart.remove();
            }, 5200);
        }
        // Cria muitos corações por segundo durante 5 segundos
        function loop() {
            if (Date.now() - start < duration) {
                for (let i = 0; i < 7; i++) createHeart(); // 7 corações por ciclo
                setTimeout(loop, 80 + Math.random() * 60);
            } else {
                raining = false;
            }
        }
        loop();
    }

    rainBtn.addEventListener('click', rainHearts);
    // Tenta tocar o áudio automaticamente, pede clique se bloqueado
    const audio = document.getElementById('bg-music');
    if (audio) {
        audio.play().catch(() => {
            // Mostra instrução para o usuário
            let msg = document.createElement('div');
            msg.style.position = 'fixed';
            msg.style.top = '0';
            msg.style.left = '0';
            msg.style.width = '100vw';
            msg.style.background = '#ffe6f0';
            msg.style.color = '#d72660';
            msg.style.fontSize = '1.2rem';
            msg.style.textAlign = 'center';
            msg.style.padding = '0.7rem';
            msg.style.zIndex = '9999';
            document.body.appendChild(msg);
            document.body.addEventListener('click', () => {
                audio.play();
                msg.remove();
            }, { once: true });
        });
        // Remove o atributo hidden para facilitar testes
        audio.removeAttribute('hidden');
    }
    const cartaContent = `
        <section class="message-section">
            <h2>Para o Meu amor: Isabela</h2>
            <p class="special-message">
                Meu Amor,<br><br>
                Há algumas semanas atrás, quando voltamos a conversar, eu senti uma coisa diferente. É como se eu tivesse sido baleado pelo cupido de uma vez.<br>
                No momento em que te enviei mensagem, senti algo estranho, como se algo me tocasse e dissesse que eu tinha feito a escolha certa.<br>
                Meu amor, eu amo estar ao seu lado. Cada momento com você faz meu mundo mais feliz. Cada conversa que temos me faz sentir mais especial. Todas as vezes em que eu penso em você é como eu perdesse metade dos meus neuronios kkkkkkkk, No dia 02/08/2025, foi o dia mais especial da minha vida. O jeito como nós nos olhamos não pode ser algo comum, é algo que me toca profundamente só de lembrar.<br>
                Eu quero que você saiba que sempre vou fazer de tudo por nós e, principalmente, por você, meu amor. Eu quero ter um futuro ao seu lado. Você se tornou alguém muito especial na minha vida.<br>
                Obrigado por tudo, meu amor. Eu gosto tanto de você que não consigo explicar. É como se eu tivesse encontrado a minha outra metade você me completa em todos os aspectos.<br>
                <br>
                Leonardo 💖
            </p>
        </section>
    `;

    const mainContent = `
        <section class="main-content">
            <div class="gallery-message-wrapper">
                <div class="gallery">
                    <img src="isa1.jfif" alt="Foto ou desenho 1">
                    <img src="isa.jfif" alt="Foto ou desenho 2">
                </div>
                <div class="message-box">
                    <p class="special-message">Isabela, Eu Amo estar ao seu lado, obrigado por fazer meu mundo mais feliz, Meu amor  "I will go to the ends of the Earth for you"<br>-Bob Dylan. 💖</p>
                </div>
            </div>
        </section>
    `;

    function setHeader(title, showCartaLink) {
        const header = document.querySelector('.header');
        header.innerHTML = `
            <div class="hearts">
                <span class="heart">&#10084;</span>
                <span class="heart">&#10084;</span>
                <span class="heart">&#10084;</span>
            </div>
            <h1 class="title">${title}</h1>
            <div class="link-area">
                <a href="https://music.youtube.com/playlist?list=PLY5_FxJ-YCto-OBkddj3MVtfT6tVjRkvV&si=Shw_BHHZeDR52Iot" target="_blank" class="special-link">Ir para Playlist</a>
                ${showCartaLink ? '<a href="#" id="carta-link" class="special-link">Ler a Carta de Amor</a>' : '<a href="#" id="home-link" class="special-link">Voltar para Página Inicial</a>'}
            </div>
        `;
        animateFooterHearts();
        if (showCartaLink) {
            document.getElementById('carta-link').addEventListener('click', function(e) {
                e.preventDefault();
                showCarta();
            });
        } else {
            document.getElementById('home-link').addEventListener('click', function(e) {
                e.preventDefault();
                showHome();
            });
        }
    }

    function showCarta() {
        setHeader('Carta de Amor', false);
        document.querySelector('main').innerHTML = cartaContent;
    }

    function showHome() {
        setHeader('Isabela', true);
        document.querySelector('main').innerHTML = mainContent;
    }

    // Detecta se está na carta ou home pelo título
    if (document.querySelector('h1.title') && document.querySelector('h1.title').textContent.includes('Carta')) {
        setHeader('Carta de Amor', false);
        document.querySelector('main').innerHTML = cartaContent;
    } else {
        setHeader('Isabela', true);
        document.querySelector('main').innerHTML = mainContent;
    }
});
