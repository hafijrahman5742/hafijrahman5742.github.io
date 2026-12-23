
      (function(){
        var KEY='rushd-cookie-consent';
        var choice=null;
        try{choice=localStorage.getItem(KEY);}catch(e){}
        function loadEmbeds(){
          document.querySelectorAll('iframe[data-consent-src]').forEach(function(f){
            f.src=f.getAttribute('data-consent-src');
            f.removeAttribute('data-consent-src');
          });
          document.querySelectorAll('[data-consent-placeholder]').forEach(function(p){p.style.display='none';});
        }
        var banner=document.getElementById('cookie-banner');
        if(choice==='accepted'){loadEmbeds();}
        else if(choice!=='declined'&&banner){banner.classList.add('show');document.body.classList.add('cookie-open');}
        function decide(v){
          try{localStorage.setItem(KEY,v);}catch(e){}
          if(banner)banner.classList.remove('show');document.body.classList.remove('cookie-open');
          if(v==='accepted')loadEmbeds();
        }
        var a=document.getElementById('cookie-accept');
        var d=document.getElementById('cookie-decline');
        if(a)a.addEventListener('click',function(){decide('accepted');});
        if(d)d.addEventListener('click',function(){decide('declined');});
        document.querySelectorAll('[data-consent-load]').forEach(function(b){
          b.addEventListener('click',function(){decide('accepted');});
        });
      })();
    