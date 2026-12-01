/* Le Sartori · pop-up "Lista de novidades"
   As respostas vão para o Google Forms "Le Sartori · Lista de novidades" (conta professoraleticiasartori@gmail.com). */
(function(){
  var FORM='https://docs.google.com/forms/d/e/1FAIpQLScpNnhNZri5E0kyfah32tWD7GXf7rBKHYGJQRXIsfbPo3bwnA/formResponse';
  var CAMPO={nome:'entry.1110472695',email:'entry.1163324645',whats:'entry.1996097869'};
  var CHAVE='ls_novidades';
  function ler(){try{return JSON.parse(localStorage.getItem(CHAVE)||'{}')}catch(e){return {}}}
  function gravar(o){try{localStorage.setItem(CHAVE,JSON.stringify(o))}catch(e){}}
  var est=ler();
  if(est.inscrita)return;
  if(est.fechou&&Date.now()-est.fechou<7*864e5)return;
  if(/\/painel\//.test(location.pathname))return;

  var css='.lsn-fundo{position:fixed;inset:0;z-index:9999;background:rgba(10,5,7,.72);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .35s}'+
  '.lsn-fundo.on{opacity:1}'+
  '.lsn-caixa{position:relative;width:100%;max-width:430px;max-height:calc(100vh - 32px);overflow:auto;background:#1A0C13;border:1px solid rgba(201,169,106,.45);border-radius:16px;padding:32px 26px 24px;color:#E8DCE1;font-family:Montserrat,system-ui,sans-serif;box-shadow:0 30px 80px -20px rgba(0,0,0,.8);transform:translateY(12px);transition:transform .35s}'+
  '.lsn-fundo.on .lsn-caixa{transform:none}'+
  '.lsn-x{position:absolute;top:8px;right:10px;width:40px;height:40px;border:0;background:none;color:#B7A2AB;font-size:26px;line-height:1;cursor:pointer}'+
  '.lsn-olho{margin:0;font-size:10px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:#C9A96A}'+
  '.lsn-tit{margin:8px 0 8px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:32px;line-height:1.05;color:#F4E9ED}'+
  '.lsn-tit em{color:#F2A9C2}'+
  '.lsn-txt{margin:0 0 18px;font-size:14px;line-height:1.55;color:#C9B5BE}'+
  '.lsn-caixa label{display:block;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C9A96A;margin:0 0 6px}'+
  '.lsn-caixa input{width:100%;margin:0 0 14px;padding:13px 14px;border-radius:10px;border:1px solid rgba(244,217,228,.35);background:rgba(255,255,255,.05);color:#F4E9ED;font:16px Montserrat,system-ui,sans-serif}'+
  '.lsn-caixa input:focus{outline:2px solid #C2185B;outline-offset:1px}'+
  '.lsn-btn{width:100%;min-height:52px;border:0;border-radius:999px;background:#C2185B;color:#fff;font:600 13px Montserrat,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}'+
  '.lsn-btn:hover{background:#9C1349}.lsn-btn[disabled]{opacity:.6}'+
  '.lsn-mini{margin:12px 0 0;font-size:11px;line-height:1.5;color:#9C8790;text-align:center}'+
  '.lsn-erro{margin:-6px 0 12px;font-size:12px;color:#F2A9C2;min-height:1em}'+
  '.lsn-ok{text-align:center;padding:10px 0}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var fundo=document.createElement('div');fundo.className='lsn-fundo';fundo.setAttribute('role','dialog');fundo.setAttribute('aria-modal','true');fundo.setAttribute('aria-labelledby','lsn-tit');
  fundo.innerHTML='<div class="lsn-caixa">'+
    '<button class="lsn-x" type="button" aria-label="Fechar">×</button>'+
    '<div class="lsn-corpo">'+
    '<p class="lsn-olho">Lista de novidades Le Sartori</p>'+
    '<h2 class="lsn-tit" id="lsn-tit">Seja a primeira a <em>saber</em></h2>'+
    '<p class="lsn-txt">Deixe seu contato e receba antes de todo mundo os novos cursos, e-books e lançamentos, com condições especiais só para quem está na lista.</p>'+
    '<form novalidate>'+
    '<label for="lsn-nome">Nome</label><input id="lsn-nome" name="nome" autocomplete="name" required>'+
    '<label for="lsn-email">E-mail</label><input id="lsn-email" name="email" type="email" autocomplete="email" required>'+
    '<label for="lsn-whats">WhatsApp com DDD</label><input id="lsn-whats" name="whats" type="tel" autocomplete="tel" inputmode="tel" placeholder="(13) 90000-0000" required>'+
    '<p class="lsn-erro" aria-live="polite"></p>'+
    '<button class="lsn-btn" type="submit">Quero receber as novidades</button>'+
    '<p class="lsn-mini">Seus dados ficam só com a Le Sartori. Você pode pedir para sair da lista quando quiser.</p>'+
    '</form></div></div>';

  function fechar(marcar){fundo.classList.remove('on');setTimeout(function(){if(fundo.parentNode)fundo.parentNode.removeChild(fundo)},350);if(marcar){var e=ler();e.fechou=Date.now();gravar(e)}document.removeEventListener('keydown',esc)}
  function esc(e){if(e.key==='Escape')fechar(true)}
  fundo.addEventListener('click',function(e){if(e.target===fundo)fechar(true)});
  fundo.querySelector('.lsn-x').addEventListener('click',function(){fechar(true)});

  fundo.querySelector('form').addEventListener('submit',function(e){
    e.preventDefault();
    var f=e.target,erro=f.querySelector('.lsn-erro');
    var nome=f.nome.value.trim(),email=f.email.value.trim(),whats=f.whats.value.trim();
    if(nome.length<2){erro.textContent='Escreva o seu nome.';f.nome.focus();return}
    if(!/^\S+@\S+\.\S+$/.test(email)){erro.textContent='Confira o seu e-mail.';f.email.focus();return}
    if(whats.replace(/\D/g,'').length<10){erro.textContent='Coloque o WhatsApp com DDD.';f.whats.focus();return}
    erro.textContent='';
    var b=f.querySelector('.lsn-btn');b.disabled=true;b.textContent='Enviando...';
    var dados=new FormData();dados.append(CAMPO.nome,nome);dados.append(CAMPO.email,email);dados.append(CAMPO.whats,whats);
    fetch(FORM,{method:'POST',mode:'no-cors',body:dados}).then(function(){
      var e2=ler();e2.inscrita=Date.now();gravar(e2);
      try{if(window.fbq)fbq('track','Lead')}catch(x){}
      fundo.querySelector('.lsn-corpo').innerHTML='<div class="lsn-ok"><p class="lsn-olho">Tudo certo</p><h2 class="lsn-tit">Você está na <em>lista</em>!</h2><p class="lsn-txt">Obrigada, '+nome.split(' ')[0].replace(/[<>&"]/g,'')+'. Assim que tiver novidade, você fica sabendo primeiro.</p><button class="lsn-btn" type="button">Continuar no site</button></div>';
      fundo.querySelector('.lsn-ok .lsn-btn').addEventListener('click',function(){fechar(false)});
    }).catch(function(){b.disabled=false;b.textContent='Quero receber as novidades';erro.textContent='Não consegui enviar. Tente de novo, por favor.'});
  });

  var aberto=false;
  function abrir(){if(aberto)return;aberto=true;document.body.appendChild(fundo);requestAnimationFrame(function(){fundo.classList.add('on')});document.addEventListener('keydown',esc);window.removeEventListener('scroll',rolou)}
  function rolou(){var h=document.documentElement;if((h.scrollTop+innerHeight)/h.scrollHeight>.45)abrir()}
  window.addEventListener('scroll',rolou,{passive:true});
  setTimeout(abrir,20000);
  window.lsNovidades=abrir;
})();
