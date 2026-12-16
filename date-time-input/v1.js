class HSGDateTimeInput extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const mode=this.getAttribute('mode')||'datetime';
 this._mode=mode;
 const style=document.createElement('style');
 style.textContent=':host{display:block}input,select{box-sizing:border-box;padding:12px;border:1px solid #aaa;border-radius:8px;font:inherit;background:white;color:#182230}input{width:100%;min-width:0}select{flex:1;min-width:0} .time{display:flex;align-items:center;gap:8px;margin-top:6px}button{margin-top:8px;padding:8px;font:inherit}small{display:block;margin-top:4px;color:#666}';
 root.append(style);
 const emit=()=>this.dispatchEvent(new Event('input',{bubbles:true}));
 if(mode!=='time'){
 const date=document.createElement('input');date.type='date';date.setAttribute('aria-label','Date');root.append(date);this._date=date;
 date.addEventListener('input',e=>{e.stopPropagation();emit();});
 }
 if(mode!=='date'){
 const row=document.createElement('div');row.className='time';
 const make=(label,count)=>{const s=document.createElement('select');s.setAttribute('aria-label',label);s.add(new Option(label,''));for(let i=0;i<count;i++){const v=String(i).padStart(2,'0');s.add(new Option(v,v));}s.addEventListener('change',emit);return s;};
 this._hour=make('Hour',24);this._minute=make('Minute',60);
 row.append(this._hour,document.createTextNode(':'),this._minute);root.append(row);
 const hint=document.createElement('small');hint.textContent='24-hour time (00:00–23:59)';root.append(hint);
 }
 const button=document.createElement('button');button.type='button';button.textContent='Use now';root.append(button);
 const now=()=>{const d=new Date();const pad=n=>String(n).padStart(2,'0');const date=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());const time=pad(d.getHours())+':'+pad(d.getMinutes());this.value=mode==='date'?date:mode==='time'?time:date+'T'+time;};
 button.addEventListener('click',()=>{now();emit();});
 if(this.getAttribute('default')==='now')now();
 }
 get value(){const date=this._date?.value;const h=this._hour?.value;const m=this._minute?.value;const time=h&&m?h+':'+m:null;return this._mode==='date'?date||null:this._mode==='time'?time:date&&time?date+'T'+time:null;}
 set value(v){const s=String(v??'');const parts=s.split('T');if(this._date)this._date.value=parts[0]||'';if(this._hour){const t=this._mode==='time'?s:parts[1]||'';const [h,m]=t.split(':');this._hour.value=h||'';this._minute.value=m||'';}}
}
customElements.define('hsg-date-time-input',HSGDateTimeInput);