// Navigation
function showPage(pageId) {
    // Esconde todas as páginas
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });

    // Mostra a página selecionada
    const page = document.getElementById(pageId);
    if (page) {
        page.style.display = '';
        page.classList.add('active');
    }

    // Atualiza o menu
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    const navLink = document.getElementById('nav-' + pageId);
    if (navLink) navLink.classList.add('active');

    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menu hamburguer
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            menuToggle.classList.toggle('active');
        });
    }

    // Efeitos de hover nos cards
    document.querySelectorAll('.card, .problem-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Formulário (verifica se existe antes)
document.addEventListener('DOMContentLoaded', function () {
    const pesquisaForm = document.getElementById('pesquisaForm');
    if (pesquisaForm) {
        pesquisaForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

            console.log('Dados da pesquisa:', data);

            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading"></span> Enviando...';
            submitBtn.disabled = true;

            // Simulate submission
            setTimeout(() => {
                // Hide form and show success message
                document.getElementById('pesquisaForm').style.display = 'none';
                document.getElementById('successMessage').style.display = 'block';

                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
});

function resetForm() {
    const pesquisaForm = document.getElementById('pesquisaForm');
    const successMessage = document.getElementById('successMessage');
    if (pesquisaForm && successMessage) {
        pesquisaForm.reset();
        pesquisaForm.style.display = 'block';
        successMessage.style.display = 'none';
    }
}

// EmailJS (verifica se existe antes)
function sendEmail(event) {
    event.preventDefault(); // evita o reload do form

    const parms = {
        concentracao: document.querySelector('input[name="concentracao"]:checked')?.value || "",
        cansaco: document.querySelector('input[name="cansaco"]:checked')?.value || "",
        sono_energia: document.querySelector('input[name="sono_energia"]:checked')?.value || "",

        pular_refeicoes: document.querySelector('input[name="pular_refeicoes"]:checked')?.value || "",
        ultraprocessados: document.querySelector('input[name="ultraprocessados"]:checked')?.value || "",
        equilibrada: document.querySelector('input[name="equilibrada"]:checked')?.value || "",

        conhece_neuro: document.querySelector('input[name="conhece_neuro"]:checked')?.value || "",
        deficiencia: document.querySelector('input[name="deficiencia"]:checked')?.value || "",
        interesse: document.querySelector('input[name="interesse"]:checked')?.value || ""
    };

    emailjs.send("service_9c641zo", "template_tfxqytg", parms)
        .then(() => {
            alert("Email enviado com sucesso!");
            document.getElementById("pesquisaForm").reset();
            document.getElementById("successMessage").style.display = "block";
        })
        .catch((error) => {
            alert("Erro ao enviar o email: " + error.text);
        });
}
   function calculateResult() {
            let score = 0;
            const questions = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"];
            let allAnswered = true;

            questions.forEach(qName => {
                const selectedOption = document.querySelector(`input[name="${qName}"]:checked`);
                if (selectedOption) {
                    score += parseInt(selectedOption.value);
                } else {
                    allAnswered = false;
                }
            });

            const resultDiv = document.getElementById("result");
            const scoreText = document.getElementById("score-text");
            const feedbackText = document.getElementById("feedback-text");

            if (!allAnswered) {
                scoreText.textContent = "Por favor, responda a todas as perguntas para ver seu resultado.";
                feedbackText.textContent = "";
                resultDiv.style.display = "block";
                return;
            }

            scoreText.textContent = `Sua pontuação total é: ${score} pontos.`;

            // Ajustando as faixas de pontuação para 10 perguntas (máximo 30 pontos)
            if (score >= 0 && score <= 10) {
                feedbackText.textContent = "Sinal de Alerta! Seus hábitos alimentares podem estar prejudicando seu desempenho cognitivo e bem-estar mental. É um bom momento para começar a fazer pequenas mudanças e explorar mais sobre a neuro nutrição. Seu cérebro vai agradecer!";
            } else if (score >= 11 && score <= 20) {
                feedbackText.textContent = "Bom Começo! Você já tem alguns hábitos saudáveis, mas há espaço para melhorias. Pequenos ajustes na sua dieta podem trazer grandes benefícios para seu foco, memória e energia. Continue aprendendo e aplicando os princípios da neuro nutrição!";
            } else if (score >= 21 && score <= 30) {
                feedbackText.textContent = "Mente Alimentada! Parabéns! Você está no caminho certo para nutrir seu cérebro de forma eficaz. Seus hábitos contribuem significativamente para seu desempenho cognitivo e bem-estar. Mantenha o bom trabalho e continue buscando otimizar sua saúde mental através da alimentação.";
            }

            resultDiv.style.display = "block";
        }