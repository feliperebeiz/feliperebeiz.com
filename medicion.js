/* Medición con Google Analytics: solo se carga si el visitante acepta. */
(function(){
  var ID='G-K28BBRPNMP',K='medicion',en=document.documentElement.lang==='en';
  if(ID.indexOf('XXXX')>-1)return;
  function get(){try{return localStorage.getItem(K)}catch(e){return null}}
  function set(v){try{localStorage.setItem(K,v)}catch(e){}}
  function load(){
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());gtag('config',ID);
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
      var m=a.href.match(/amazon\.([a-z.]+)\/.*?(B0[A-Z0-9]{8})/);
      if(m)gtag('event','clic_amazon',{tienda:'amazon.'+m[1],asin:m[2],pagina:location.pathname});
      else if(/\/subscribe/.test(a.href))gtag('event','clic_suscribirme',{pagina:location.pathname});
    });
  }
  function ask(){
    var old=document.getElementById('aviso-cookies');if(old)return;
    var d=document.createElement('div');d.id='aviso-cookies';d.setAttribute('role','dialog');d.setAttribute('aria-label',en?'Cookies':'Cookies');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;max-width:560px;margin:auto;background:#fff;color:#222;border:1px solid #ccc;border-radius:10px;padding:16px;box-shadow:0 6px 24px rgba(0,0,0,.18);font:15px/1.45 Inter,system-ui,sans-serif;z-index:99';
    d.innerHTML='<p style="margin:0 0 12px">'+(en?'I use Google Analytics cookies to see how many people visit and which books interest them. Only if you accept.':'Uso cookies de Google Analytics para saber cuánta gente visita la web y qué libros le interesan. Solo si aceptas.')+'</p>';
    [['no',en?'Reject':'Rechazar'],['si',en?'Accept':'Aceptar']].forEach(function(b){
      var x=document.createElement('button');x.type='button';x.textContent=b[1];
      x.style.cssText='min-height:44px;padding:0 20px;margin-right:10px;border:1px solid #222;border-radius:8px;background:#fff;color:#222;font:inherit;cursor:pointer';
      x.onclick=function(){var prev=get();set(b[0]);d.remove();if(b[0]==='si'){if(prev!=='si')load()}else if(prev==='si')location.reload()};d.appendChild(x)});
    document.body.appendChild(d);
  }
  function link(){var f=document.querySelector('footer');if(!f)return;var a=document.createElement('a');a.href='#';a.textContent='Cookies';a.style.marginLeft='10px';a.onclick=function(e){e.preventDefault();ask()};f.appendChild(a)}
  function go(){link();var v=get();if(v==='si')load();else if(v!=='no')ask()}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
