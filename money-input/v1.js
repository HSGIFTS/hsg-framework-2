// Money Input candidate 1 — unsigned whole amounts
class HsgMoneyInput extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 root.innerHTML='<style>:host{display:block}input{box-sizing:border-box;width:100%;font:inherit;padding:12px;border:1px solid #aaa;border-radius:8px;background:Canvas;color:CanvasText}</style><input type="text" inputmode="numeric" autocomplete="off" aria-label="Amount" placeholder="0">';
 const input=root.querySelector('input');
 const format=s=>s.replace(/\D/g,'').replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+(?!\d))/g,',');
 input.addEventListener('input',()=>{
 const before=input.value.slice(0,input.selectionStart).replace(/\D/g,'').length;
 input.value=format(input.value);
 let p=0,n=0;while(p<input.value.length&&n<before){if(/\d/.test(input.value[p]))n++;p++;}
 input.setSelectionRange(p,p);
 this.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
 });
 input.addEventListener('keydown',e=>{const p=input.selectionStart;if(p!==input.selectionEnd)return;if(e.key==='Backspace'&&input.value[p-1]===',')input.setSelectionRange(p-1,p-1);if(e.key==='Delete'&&input.value[p]===',')input.setSelectionRange(p+1,p+1);});
 }
 get value(){return this.shadowRoot?.querySelector('input').value.replace(/,/g,'')||'';}
}
if(!customElements.get('hsg-money-input'))customElements.define('hsg-money-input',HsgMoneyInput);
