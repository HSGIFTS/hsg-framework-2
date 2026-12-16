class HSGSelectionInput extends HTMLElement {
 connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:'open'});this._mode=this.getAttribute('mode')||'dropdown';try{this._options=JSON.parse(this.getAttribute('options')||'[]');}catch{this._options=[];}this._value=this._mode==='checkbox'?[]:'';this.render();}
 render(){const root=this.shadowRoot;root.replaceChildren();const style=document.createElement('style');style.textContent=':host{display:block}select{width:100%;box-sizing:border-box;padding:12px;border:1px solid #aaa;border-radius:8px;font:inherit}label{display:flex;align-items:center;gap:10px;padding:10px 0}input{width:20px;height:20px;margin:0}';root.append(style);
 const emit=()=>this.dispatchEvent(new Event('input',{bubbles:true}));
 if(this._mode==='dropdown'){const s=document.createElement('select');s.setAttribute('aria-label',this.getAttribute('label')||'Select option');s.add(new Option('Select an option',''));for(const o of this._options)s.add(new Option(o.label,o.value));s.value=this._value;s.addEventListener('change',()=>{this._value=s.value;emit();});root.append(s);}
 else{const group=document.createElement('div');group.setAttribute('role','group');group.setAttribute('aria-label',this.getAttribute('label')||'Options');for(const o of this._options){const l=document.createElement('label');const i=document.createElement('input');i.type=this._mode==='checkbox'?'checkbox':'radio';i.name='selection';i.value=String(o.value);i.checked=this._mode==='checkbox'?this._value.includes(i.value):this._value===i.value;i.addEventListener('change',()=>{this._value=this._mode==='checkbox'?[...group.querySelectorAll('input:checked')].map(x=>x.value):i.value;emit();});l.append(i,document.createTextNode(o.label));group.append(l);}root.append(group);}
 }
 get value(){return Array.isArray(this._value)?[...this._value]:this._value||null;}
 set value(v){const allowed=(this._options||[]).map(o=>String(o.value));this._value=this._mode==='checkbox'?(Array.isArray(v)?v.map(String).filter(x=>allowed.includes(x)):[]):allowed.includes(String(v))?String(v):'';if(this.shadowRoot)this.render();}
 set options(v){this._options=Array.isArray(v)?v.filter(o=>o&&o.value!=null&&String(o.value)!==''):[];this.value=this._value;}
 get options(){return [...(this._options||[])];}
}
customElements.define('hsg-selection-input',HSGSelectionInput);