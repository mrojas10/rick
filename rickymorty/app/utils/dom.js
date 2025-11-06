(function(global){
  function qs(sel, root=document){ return root.querySelector(sel); }
  function qsa(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }
  function el(tag, props){ const n=document.createElement(tag); if(props) Object.assign(n, props); return n; }
  global.$ = { qs, qsa, el };
})(window);


