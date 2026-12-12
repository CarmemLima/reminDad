 

    const data = document.querySelector('#data') //retorno innerHTML na div data
    const relogio = document.querySelector('#relogio') //retorno innerHTML na div relogio
    const retorno = document.querySelector('#retorno') //retorno innerHTML na div retorno
    const botaoSim = document.querySelector('#bsim');
    const botaoNao = document.querySelector('#bnao');
    const botaoAvançar = document.querySelector('#bavançar');
    const atual = new Date(); //define a data atual. Os get's sao utilizados de acordo com as info do metodo newDate()
    const RetornoAlarme = document.querySelector('#alarme');
   //'<img src="imagens/icone talheres.jpg" alt="imag">'; //para exibir a imagem na div retorno após o alarme
   const TelaInicial = document.querySelectorAll('.telainicial');
    const somAlarme = '<audio src="sons/digital-alarm-clock-buzzer-458027.mp3" controls/>';
    const meuClique = document.querySelector('#Botoes'); //div que contem os botoes de clique
  
    
    
    function dataCompleta(){
    const dataHora = atual.toLocaleString('pt-BR', {// Formata a data completa
     timeZone: 'America/Fortaleza',   
     weekday: 'long',
     day: '2-digit',
     month:'long',
     year: 'numeric',  
    });

    const hora = atual.toLocaleString('pt-BR', {//Formata a hora
     timeZone: 'America/Fortaleza',
     hour: '2-digit',
     minute: '2-digit',
     second: '2-digit',
     hour12: false});
    
    data.innerHTML = dataHora; 
    relogio.innerHTML = hora;
    }

    
    function clicar(){//função de clique é executada apenas quando o alarme for disparado.

    const clicado = event.target; 
   
    if(botaoSim == clicado){     
        retorno.innerHTML = `<img class="rounded-lg w-5/5 h-5/5" src="imagens/fotos-notificaçoes/rambo1-naodeveria.jpg" alt="Imagem de notificação">`;
      } else if(botaoNao == clicado){
        retorno.innerHTML =  `<img class="rounded-lg w-5/5 h-5/5"src="imagens/fotos-notificaçoes/chan1-refliberada.jpg" alt="Imagem de notificação" >`;
      }/*  else if(botaoAvançar == clicado){
        retorno.innerHTML = 'até mais';        
      }  */else {
        //retorno.innerHTML = imgTelaInicial;
      };
      
       
        setTimeout (() => { 
          retorno.innerHTML = `<div class="telainicial w-20 h-20">
                <img src="imagens/sino.png" alt="icone sino" >
              </div>
              <div class="telainicial">
                <h1 class="font-bold">Lembrete</h1>
                <h2>Aguardando sua próxima refeição.</h2>
             </div>`; //exibe a tela inicial (é mais simples utilizar a tag que quer retornar dentro de crases)
        }, 6000); //tempo de 6 segundos para voltar a tela inicial
  }

   
  function alarme(){//função que é executada no horário definido para alarme
    const hora = atual.getHours(); 
    const minuto = atual.getMinutes();
    
     if(hora === 10  ){
      meuClique.addEventListener('click', clicar); //adiciona o evento de clique aos botões apenas quando o alarme for disparado. o evento escutador deve estar fora da função que irá executar a ação (função clicar).
      TelaInicial.forEach((elemento) => {
        elemento.style.display = 'none';
      }); //esconde a tela inicial (como Tela Inicial possui dois elementos em uma classe, é necessário utilizar o forEach para percorrer cada elemento e aplicar o display none)
      RetornoAlarme.style.display = 'block'; //a div alarme está oculta no HTML. para exibir é necessario colocar o display block no disparo do alarme.
    }  else{
      //retorno.innerHTML = imgTelaInicial;
    } 
    
         
  }

    dataCompleta(); // executa a função
    alarme(); // executa a função
   

//EXPLICAÇÕES:
  //event.target: aponta para o elemento que foi manipulado (nesse caso os botoes). o event é um objeto (criado automaticamente pelo navegador) que contem varias informações sobre o evento, ele retorna o evento que está sendo manipulado atualmente (os eventos podem ser clique, tecla pressionada, posição do mouse, input etc). obs: o event fora de um contexto de evento manipulado é sempre um valor indefinido.) o target é uma propriedade do event (somente leitura) que representa o elemento do HTML que disparou o evento (nesse caso os botões).

  //add.EventListener: é o método escutador do evento de clique. O Primeiro parametro é o tipo do evento (ex: 'click'. obs: nao se usa o prefixo 'on' para o evento. usa-se apenas 'click'); O Segundo parametro é a função que queremos chamar quando o evento ocorrer.

  //setTimeout: para que o setTimeout seja habilitado, é necessário que esteja dentro do evento de clique (addEventListener); a função do addEventListener apenas executa a ação do clique. se o setTimeout for usado fora do addEventListener, o setTimeout nao funcionará.


  
