class HsgMoneyShorthand extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const mode=this.getAttribute('mode')||'selectable';
 const initial=mode==='millions'||(mode==='selectable'&&this.getAttribute('default-mode')==='millions')?'1000000':'1000';
 root.innerHTML='<style>:host{display:block}input,select{box-sizing:border-box;width:100%;font:inherit;padding:12px;border:1px solid #aaa;border-radius:8px;background:Canvas;color:CanvasText}select{margin-bottom:10px}output{display:block;margin-top:10px;font-weight:bold;color:#15803d;overflow-wrap:anywhere}</style><select aria-label="Shorthand unit"><option value="1000">Thousands</option><option value="1000000">Millions</option></select><input type="text" inputmode="decimal" autocomplete="off" aria-label="Shorthand amount" placeholder="0"><output aria-live="polite"></output>';
 const input=root.querySelector('input'),select=root.querySelector('select');
 select.value=initial;select.hidden=mode!=='selectable';
 let previous='';
 const refresh=()=>{root.querySelector('output').textContent=this.value===''?'—':BigInt(this.value).toLocaleString('en-US')+' TZS';this.dispatchEvent(new Event('input',{bubbles:true,composed:true}));};
 input.addEventListener('input',e=>{e.stopPropagation();if(/^\d*(\.\d{0,3})?$/.test(input.value)){previous=input.value;}else{const p=input.selectionStart;input.value=previous;input.setSelectionRange(Math.max(0,p-1),Math.max(0,p-1));}refresh();});
 select.addEventListener('input',e=>{e.stopPropagation();refresh();});refresh();
 }
 get value(){if(!this.shadowRoot)return '';const s=this.shadowRoot.querySelector('input').value;if(!/\d/.test(s))return '';const [whole,frac='']=s.split('.');const n=BigInt(whole||'0')*1000n+BigInt(frac.padEnd(3,'0'));return (n*BigInt(this.shadowRoot.querySelector('select').value)/1000n).toString();}
}
if(!customElements.get('hsg-money-shorthand'))customElements.define('hsg-money-shorthand',HsgMoneyShorthand);
