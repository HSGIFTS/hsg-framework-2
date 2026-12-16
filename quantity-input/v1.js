class HSGQuantityInput extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const input=document.createElement('input');
 const unit=document.createElement('span');
 const precision=Number(this.getAttribute('precision')??0);
 const p=Number.isInteger(precision)&&precision>=0&&precision<=10?precision:0;
 input.type='number';input.inputMode=p?'decimal':'numeric';input.step=String(10**(-p));
 input.min=this.getAttribute('min')??'0';
 if(this.hasAttribute('max'))input.max=this.getAttribute('max');
 input.setAttribute('aria-label',this.getAttribute('label')||'Quantity');
 unit.textContent=this.getAttribute('unit')||'';
 const style=document.createElement('style');style.textContent=':host{display:flex;align-items:center;gap:10px}input{box-sizing:border-box;width:100%;min-width:0;padding:12px;border:1px solid #aaa;border-radius:8px;font:inherit}input:invalid{border-color:#c33}span{white-space:nowrap}';
 root.append(style,input,unit);this._input=input;
 input.addEventListener('input',e=>{e.stopPropagation();this.dispatchEvent(new Event('input',{bubbles:true}));});
 }
 get value(){return this._input&&this._input.value!==''&&this._input.validity.valid?this._input.valueAsNumber:null;}
 set value(v){if(this._input)this._input.value=v??'';}
}
customElements.define('hsg-quantity-input',HSGQuantityInput);