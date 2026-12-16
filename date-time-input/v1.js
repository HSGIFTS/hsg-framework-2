class HSGDateTimeInput extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const mode=this.getAttribute('mode')||'datetime';
 const input=document.createElement('input');
 input.type=mode==='date'?'date':mode==='time'?'time':'datetime-local';
 input.lang='en-GB';
 input.setAttribute('aria-label',this.getAttribute('label')||'Date and time');
 const style=document.createElement('style');
 style.textContent=':host{display:block}input{box-sizing:border-box;width:100%;min-width:0;padding:12px;border:1px solid #aaa;border-radius:8px;font:inherit}button{margin-top:8px;padding:8px;font:inherit}';
 const button=document.createElement('button');button.type='button';button.textContent='Use now';
 root.append(style,input,button);this._input=input;
 const emit=()=>this.dispatchEvent(new Event('input',{bubbles:true}));
 input.addEventListener('input',e=>{e.stopPropagation();emit();});
 const now=()=>{const d=new Date();const pad=n=>String(n).padStart(2,'0');const date=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());const time=pad(d.getHours())+':'+pad(d.getMinutes());input.value=mode==='date'?date:mode==='time'?time:date+'T'+time;};
 button.addEventListener('click',()=>{now();emit();});
 if(this.getAttribute('default')==='now')now();
 }
 get value(){return this._input?.value||null;}
 set value(v){if(this._input)this._input.value=v??'';}
}
customElements.define('hsg-date-time-input',HSGDateTimeInput);