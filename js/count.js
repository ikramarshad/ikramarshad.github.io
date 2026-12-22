// Anonymous counters (Abacus, https://abacus.jasoncameron.dev). No cookies, no personal data:
// only totals such as "page opened" and "Google Play button tapped" are counted.
(function(){
  var NS='ikramarshad-github-io', API='https://abacus.jasoncameron.dev/hit/'+NS+'/';
  var q=new URLSearchParams(location.search), ls={};
  try{ls=window.localStorage}catch(e){}
  if(q.has('nocount')){try{ls.setItem('ak-nocount','1')}catch(e){}}
  var off=false;try{off=ls.getItem('ak-nocount')==='1'}catch(e){}
  var fromAd=q.has('fbclid')||q.has('utm_source');
  function hit(k){if(off)return;try{fetch(API+k,{mode:'cors',keepalive:true,cache:'no-store'}).catch(function(){})}catch(e){}}
  function once(flag,k){var seen=null;try{seen=ls.getItem(flag)}catch(e){}if(!seen){hit(k);try{ls.setItem(flag,'1')}catch(e){}}}
  var page=document.documentElement.getAttribute('data-count')||'page';
  hit(page+'-visits');
  once('ak-seen-'+page,page+'-visitors');
  if(fromAd)hit(page+'-visits-ad');
  if(fromAd){try{sessionStorage.setItem('ak-ad','1')}catch(e){}}
  var adSession=fromAd;try{adSession=adSession||sessionStorage.getItem('ak-ad')==='1'}catch(e){}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-play]');if(!a)return;
    hit('play-clicks');
    if(adSession)hit('play-clicks-ad');
    once('ak-played','play-clickers');
  },true);
})();
