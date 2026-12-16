class HSGPhoneInput extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const style=document.createElement('style');style.textContent=':host{display:block}input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #aaa;border-radius:8px;font:inherit}input[aria-invalid=true]{border-color:#c33}small{display:block;margin-top:6px;color:#666}';
 const input=document.createElement('input');input.type='tel';input.autocomplete='tel';input.placeholder='07XXXXXXXX';input.setAttribute('aria-label',this.getAttribute('label')||'Tanzania mobile number');
 const hint=document.createElement('small');hint.setAttribute('aria-live','polite');
 root.append(style,input,hint);this._input=input;
 const refresh=()=>{const v=this.value;input.setAttribute('aria-invalid',String(!!input.value.trim()&&!v));hint.textContent=v?'Valid format: '+v:input.value.trim()?'Enter a valid Tanzanian mobile number':'Supports 06, 07, 6, 7, 255 and +255 prefixes';};
 const limit=s=>{const clean=s.replace(/[\s()-]/g,'');const max=clean.startsWith('+')?13:clean.startsWith('2')?12:clean.startsWith('0')?10:9;return {clean,max};};
 input.addEventListener('beforeinput',e=>{if(!e.inputType.startsWith('insert')||e.data==null)return;const next=input.value.slice(0,input.selectionStart)+e.data+input.value.slice(input.selectionEnd);const {clean,max}=limit(next);if(!/^\+?\d*$/.test(clean)||clean.length>max)e.preventDefault();});
 input.addEventListener('paste',e=>{const data=e.clipboardData?.getData('text');if(data==null)return;e.preventDefault();const next=input.value.slice(0,input.selectionStart)+data+input.value.slice(input.selectionEnd);const {clean,max}=limit(next);if(/^\+?\d*$/.test(clean)&&clean.length<=max){input.value=clean;input.dispatchEvent(new Event('input',{bubbles:true}));}});
 let previous='';
 this._refresh=()=>{previous=input.value;refresh();};
 input.addEventListener('input',e=>{e.stopPropagation();const {clean,max}=limit(input.value);if(!/^\+?\d*$/.test(clean)||clean.length>max)input.value=previous;else previous=input.value;refresh();this.dispatchEvent(new Event('input',{bubbles:true}));});
 input.addEventListener('blur',()=>{if(this.value)input.value=this.value;previous=input.value;refresh();});
 refresh();
 }
 get value(){const s=(this._input?.value||'').trim().replace(/[\s()-]/g,'');const match=s.match(/^(?:\+255|255|0)?([67]\d{8})$/);return match?'+255'+match[1]:null;}
 set value(v){if(this._input){this._input.value=v??'';this._refresh();}}
}
customElements.define('hsg-phone-input',HSGPhoneInput);