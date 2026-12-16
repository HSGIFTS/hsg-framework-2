class HSGTextInput extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const style=document.createElement('style');style.textContent=':host{display:block}input,textarea{box-sizing:border-box;width:100%;padding:12px;border:1px solid #aaa;border-radius:8px;font:inherit}textarea{resize:vertical;min-height:90px}small{display:block;color:#666;margin-top:5px}';
 const input=document.createElement(this.hasAttribute('multiline')?'textarea':'input');
 if(input.tagName==='INPUT')input.type='text';
 input.placeholder=this.getAttribute('placeholder')||'';
 input.setAttribute('aria-label',this.getAttribute('label')||'Text');
 input.required=this.hasAttribute('required');input.readOnly=this.hasAttribute('readonly');
 const max=Number(this.getAttribute('maxlength'));if(this.hasAttribute('maxlength')&&Number.isInteger(max)&&max>=0)input.maxLength=max;
 const cap=this.getAttribute('capitalize')||'none';input.setAttribute('autocapitalize',cap==='upper'?'characters':cap);
 if(cap==='upper')input.style.textTransform='uppercase';
 const hint=document.createElement('small');root.append(style,input,hint);this._input=input;
 const normalize=v=>{let s=String(v??'');if(cap==='upper')s=s.toUpperCase();if(input.maxLength>=0)s=s.slice(0,input.maxLength);return s;};
 const refresh=()=>{hint.textContent=(input.required?'Required':'Optional')+(input.maxLength>=0?' · '+input.value.length+'/'+input.maxLength:'')+(input.readOnly?' · Read only':'');};
 this._normalize=normalize;this._refresh=refresh;
 input.addEventListener('input',e=>{e.stopPropagation();const pos=input.selectionStart;const next=normalize(input.value);if(next!==input.value){input.value=next;input.setSelectionRange(pos,pos);}refresh();this.dispatchEvent(new Event('input',{bubbles:true}));});
 this.value=this.getAttribute('value')||'';
 }
 get value(){return this._input?.value??'';}
 get valid(){return !!this._input&&this._input.validity.valid&&(!this._input.required||!!this.value.trim());}
 set value(v){if(this._input){this._input.value=this._normalize(v);this._refresh();}}
}
customElements.define('hsg-text-input',HSGTextInput);