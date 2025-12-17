//HEADER*********************
//FUNÇÃO DE DEIXAR A A ABA DO CABEÇALHO SINALIZADA
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".menu a");

    links.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add("active");
        }
    });
});
//¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨
const filtro = document.getElementById("filtro"); 
const lista = document.getElementById("lista"); 
const info = document.getElementById("info"); 
const tabela = document.getElementById("tabelaColeta");

if (filtro && lista && tabela) { 
    const linhas = tabela.getElementsByTagName("tr");

    // Função que filtra a tabela
    function filtrarTabela(valor) {
        valor = valor.toLowerCase();
        for (let i = 1; i < linhas.length; i++) { 
            const colBairro = linhas[i].getElementsByTagName("td")[0]; 
            if (colBairro) { 
                const texto = colBairro.textContent.toLowerCase(); 
                const palavras = texto.split(" "); 
                const corresponde = palavras.some(p => p.startsWith(valor)); 
                linhas[i].style.display = corresponde ? "" : "none";
            }
        }
    }

    // Mostrar lista ao clicar no input
    filtro.addEventListener("click", () => { 
        lista.style.display = "block";
    });

    // Filtrar enquanto digita
    filtro.addEventListener("input", () => { 
        const valor = filtro.value; 
        filtrarTabela(valor); 

        // Ajustar o select para mostrar apenas opções correspondentes
        for (let i = 0; i < lista.options.length; i++) { 
            const texto = lista.options[i].text.toLowerCase(); 
            lista.options[i].style.display = texto.includes(valor.toLowerCase()) 
                ? "block" : "none";
        } 
        lista.style.display = "block"; 
    });

    // Filtrar ao selecionar uma opção do select
    lista.addEventListener("change", () => { 
        const bairroEscolhido = lista.value; 
        filtro.value = bairroEscolhido; 
        info.textContent = `📍 ${bairroEscolhido}`; 
        filtrarTabela(bairroEscolhido); 
        lista.style.display = "none"; 
    });

    // Fecha lista ao clicar fora
    document.addEventListener("click", (e) => {
        if (!filtro.contains(e.target) && !lista.contains(e.target)) { 
            lista.style.display = "none"; 
        }
    });
}




/***lixeiras  */
document.addEventListener("DOMContentLoaded", function () {

    const abrir = document.getElementById("btnAbrir");
    const fechar = document.getElementById("btnFechar");
    const popup = document.getElementById("popup");

    abrir.addEventListener("click", () => {
        popup.style.display = "flex";
    });

    fechar.addEventListener("click", () => {
        popup.style.display = "none";
    });

});



document.addEventListener("DOMContentLoaded", function () {

    const lixeiras = document.querySelectorAll(".lixeira");
    const popups = document.querySelectorAll(".popup");

    lixeiras.forEach(lixeira => {
        lixeira.addEventListener("click", () => {
            const idPopup = lixeira.getAttribute("data-popup");
            document.getElementById(idPopup).style.display = "flex";
        });
    });

    popups.forEach(popup => {
        const btnFechar = popup.querySelector(".fechar");
        btnFechar.addEventListener("click", () => {
            popup.style.display = "none";
        });
    });

});

// Mostrar o botão depois de descer um pouco a página
window.onscroll = function () {
    const btn = document.getElementById("btnTopo");
    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Função para voltar ao topo
function voltarTopo() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


///////////////// forms de cadastro 
 const form = document.getElementById("formCadastro");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const campos = form.querySelectorAll(".campos-cad");
    let valido = true;

    campos.forEach(campo => {
      campo.classList.remove("erro");

      if (campo.value.trim() === "") {
        campo.classList.add("erro");
        valido = false;
      }
    });

    if (!valido) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const senha = document.getElementById("senha");
    const confirmar = document.getElementById("confirmar_senha");

    if (senha.value !== confirmar.value) {
      alert("As senhas não conferem.");
      senha.classList.add("erro");
      confirmar.classList.add("erro");
      return;
    }

    alert("Cadastro realizado com sucesso!");
    form.submit();
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxILmhVlRUDpCs3N3LeHBh2fxAZIKUj002VYccv8o4DCCVVyenG19KwN1gEWzx8BiR0nw/exec'
const form = document.getElementById('formCadastro')

form.addEventListener('submit', e => {
  e.preventDefault()
  
  // Opcional: Mostrar uma mensagem de "Enviando..."
  const btn = document.getElementById('btn-maps')
  const originalText = btn.innerText
  btn.innerText = "Enviando..."
  btn.disabled = true

  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
    .then(response => {
        alert('Cadastro realizado com sucesso!')
        btn.innerText = originalText
        btn.disabled = false
        form.reset() // Limpa o formulário
    })
    .catch(error => {
        console.error('Erro!', error.message)
        alert('Erro ao enviar cadastro. Tente novamente.')
        btn.innerText = originalText
        btn.disabled = false
    })
})
  });


