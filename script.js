 

    const data = document.querySelector('#data') //retorno innerHTML na div data
    const relogio = document.querySelector('#relogio') //retorno innerHTML na div relogio
    const saudaçao = document.querySelector('#saudacao') //retorno innerHTML na div saudacao
    const retorno = document.querySelector('#retorno') //retorno innerHTML na div retorno
    const botaoSim = document.querySelector('#bsim');
    const botaoNao = document.querySelector('#bnao');
    const botaoAvançar = document.querySelector('#bavançar');
    const atual = new Date(); //define a data atual. Os get's sao utilizados de acordo com as info do metodo newDate()
    const RetornoAlarme = document.querySelector('#alarme');
   //'<img src="imagens/icone talheres.jpg" alt="imag">'; //para exibir a imagem na div retorno após o alarme
   const TelaInicial = document.querySelector('.telainicial');
    // const somAlarme = '<audio src="sons/digital-alarm-clock-buzzer-458027.mp3" controls/>';
    const meuClique = document.querySelector('#Botoes'); //div que contem os botoes de clique
  
    
    
  function dataCompleta(){
    const dataHora = atual.toLocaleString('pt-BR', {// Formata a data completa
     timeZone: 'America/Fortaleza',   
     weekday: 'long',
     day: '2-digit',
     month:'2-digit',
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
   const imgRefLiberada = `<div class="telainicial">
      <img class="w-auto h-auto" src="imagens/fotos-notificaçoes/chan1-refliberada.jpg" alt="Imagem de notificação">
      </div>`;
   const imgRefNaoLiberada = `<div class="telainicial">
      <img class="w-auto h-auto" src="imagens/fotos-notificaçoes/rambo1-naodeveria.jpg" alt="Imagem de notificação">
      </div>`;
   
    if(botaoSim == clicado){     
        retorno.innerHTML = imgRefNaoLiberada;
      } else if(botaoNao == clicado){
        retorno.innerHTML =  imgRefLiberada;
      }/*  else if(botaoAvançar == clicado){
        retorno.innerHTML = 'até mais';        
      }  */
        //  else {
        // retorno.innerHTML = `
        
        //   <div id="retorno"  class="bg-white" >
        //         <div id="saudacao">
        //             <h1>Boa noite, Antônio</h1>
        //             <h2 id="data" ></h2>
        //   </div>

        // <div class="telainicial">
        //         <img src="imagens/sino.png" alt="icone sino" >
        //       </div>
        //       <div class="telainicial">
        //         <h1 class="font-bold">Lembrete</h1>
        //         <h2>Aguardando sua próxima refeição.</h2>
        //      </div>`;
        // };
        
      function voltarTelaInicial(){//função que retorna a tela inicial após o tempo definido no setTimeout. Esta função (juntamente com o setTimeout) precisa estar dentro da função clicar() para que funcionem corretamente. Caso estejam fora da função clicar(), a função voltarTelaInicial retornará logo, sem ação do clique, no tempo definido pelo setTimeout.

        dataCompleta(); //executa a função dataCompleta para atualizar a hora e data na tela inicial
         return `<div id="saudacao">
              <h1>Boa noite, Antônio</h1>
              <h2 id="data">${data.innerHTML}</h2>
              <h2 id="relogio">${relogio.innerHTML}</h2>
        </div>
             <div class="telainicial">
                <img src="imagens/sino.png" alt="icone sino" >
                <h1 class="font-bold">Lembrete</h1>
                <h2>Aguardando sua próxima refeição.</h2>
             </div>`
      }
      setTimeout (() => { 
          
         //!!ver aqui porque ta retornando sem clicar
          retorno.innerHTML = voltarTelaInicial();
           //exibe a tela inicial (é mais simples utilizar a tag que quer retornar dentro de crases)
         
        }, 6000); //tempo de 6 segundos para voltar a tela inicial
  
      };

       
        

   
  function alarme(){//função que é executada no horário definido para alarme
    const hora = atual.getHours(); 
    const minuto = atual.getMinutes();
    
     if(hora === 7  ){
      meuClique.addEventListener('click', clicar); //adiciona o evento de clique aos botões apenas quando o alarme for disparado. o evento escutador deve estar fora da função que irá executar a ação (função clicar).
      
      TelaInicial.style.display = 'none';
       //esconde a tela inicial quando aparece a notificaçao do alarme
      RetornoAlarme.style.display = ''; //a div alarme está oculta no HTML. para exibir é necessario colocar o display em branco no disparo do alarme.  se colocar block, irá sobreescrever o css que está como flex.
    }  else{
      retorno.innerHTML = `<div id="saudacao">
              <h1>Boa noite, Antônio</h1>
              <h2 id="data">${data.innerHTML}</h2>
              <h2 id="relogio">${relogio.innerHTML}</h2>
        </div>`
        
         ` <div class="telainicial"
                <img src="imagens/sino.png" alt="icone sino" >
                <h1 class="font-bold">Lembrete</h1>
                <h2>Aguardando sua próxima refeição.</h2>
             </div>`
    } 
    
//sugestao do claude para a função de alarme:
//     const horarios = ['07:00', '12:00', '19:00'];
// let ultimoDisparo = '';

// setInterval(() => {
//   const agora = new Date(); // hora atualizada a cada segundo
//   const hhmm = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
//   const chave = agora.toDateString() + hhmm;

//   if (horarios.includes(hhmm) && chave !== ultimoDisparo) {
//     ultimoDisparo = chave;
//     alarme(); // remova de alarme() o teste "hora === 7"
//   }
// }, 1000);
         
  }

    dataCompleta(); // executa a função
    alarme(); // executa a função
   
    
    
   

//EXPLICAÇÕES:
  //event.target: aponta para o elemento que foi manipulado (nesse caso os botoes). o event é um objeto (criado automaticamente pelo navegador) que contem varias informações sobre o evento, ele retorna o evento que está sendo manipulado atualmente (os eventos podem ser clique, tecla pressionada, posição do mouse, input etc). obs: o event fora de um contexto de evento manipulado é sempre um valor indefinido. o target é uma propriedade do event (somente leitura) que representa o elemento do HTML que disparou o evento (nesse caso os botões).

  //add.EventListener: é o método escutador do evento de clique. O Primeiro parametro é o tipo do evento (ex: 'click'. obs: nao se usa o prefixo 'on' para o evento. usa-se apenas 'click'); O Segundo parametro é a função que queremos chamar quando o evento ocorrer.

  //setTimeout: para que o setTimeout seja habilitado, é necessário que esteja dentro do evento de clique (addEventListener); a função do addEventListener apenas executa a ação do clique. se o setTimeout for usado fora do addEventListener, o setTimeout nao funcionará.


  
