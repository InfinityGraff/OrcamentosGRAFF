const J={},JJ={},JJJ={},BS={},ALL={},PreTbl={},RT_Add=new Set(),RT_Rmv=new Set()

    const _Bol   =v=> v !== '_'
    const _par   =s=>(([Ty,Id,Cl,Tm,Bj,Sc]) => ({Ty,Id,Cl,Tm,Bj:_Bol(Bj),Sc:_Bol(Sc)}))(s.split('-'))
    const d_r    =e=>_par(typeof e == "string" ? e : e.dataset.r)
    const d_R    =e=>     typeof e == "string" ? e : e.dataset.r
    const PrePos =(div,Clone,Ps)=>Ps == "<" ? After(div,Clone) : Befor(div,Clone)
    const SELE   =(ev,Eu)=>{ev.preventDefault() ; Tog(Eu,'SEL')}
    const ClnObjs=(obj,bs)=>CleanObj(Object.fromEntries(ObjEtr(obj).filter(([k])=>{const r = bs[k] ; return r && r[1] !== 'I' && r[0] !== 'X' && r[1] !== 'A'})))
    const BSJsn  =(Typ,Col)=>BS[Typ].Json[Col]
    const BsJs   =(Typ,Col,Mod)=>BSJsn(Typ,Col)[Mod] // Acessar o Json do BS
    const Foto   =U=>`${BASE_URL}User/${U}.webp?v=${Date.now()}`
    const Eximg  =["jpg","jpeg","png","gif","webp","svg"]
    const src20  = '?width=20&resize=contain'
    const TrcFih2 = (e, showChild) =>{ Rmv(showChild,'NONE') ; Filh(Pai(e)).forEach(f => (f === e ? None(f) : (showChild ? (f === showChild ? Show(f) : None(f)) : Show(f)))) || (showChild && showChild.focus())} ; // GAMBIARRA
    function RenderSVVG(td){Inn($('span',td),Nm($('svg.P-P',td)))}//(GAMBIARRA) (Outras Formas de Exibir Bandeijas) isso talvez deva entrar em (BjIN)
    // OBSOLETOS - Provavelmente Excluir
        //const RR     =(r)=>$$(`td${(isArr(r)?r:[r]).map(k=>`[data-r*="${k}"]`).join('')}`)
        //const rr     =(r)=> $(`td${(isArr(r)?r:[r]).map(k=>`[data-r*="${k}"]`).join('')}`)
        //const $r     =(...arr)=>{const K=arr.filter(v=>v!=null&&v!=="").join('-') ; return K ? $(`[data-r="${K}"]`) : null} // da pra simplificar esta Limpeza
        //const MyEval =(Stg,e)=>Function('e',`return ${Stg}`)(e) // chamar o Eval
        //const OjKy   =Typ=>ObjKey(BS[Typ].Json)

    function fazJJJ(Typ,dados,Unico){
        const Tabelas=['Pdds','Serv','Pgmt','Clnt','Grad','GrdG','Arte','OS','Uber']
        const Acc={}
        const Norml=j=>{
            if(!j||typeof j!='object'||isArr(j))return j
            for(const k in j){
                let v=j[k]
                if(Tabelas.includes(k)){
                    if(v&&!isArr(v)&&typeof v=='object')v=[Norml(v)]
                    else if(isArr(v))v=v.map(Norml)
                    ;(Acc[k]??=[]).push(...(isArr(v)?v:[v]).filter(Boolean))
                    j[k]=v
                }else if(isArr(v))j[k]=v.map(Norml)
                else if(v&&typeof v=='object')j[k]=Norml(v)
                j[k]??=''
            }
            return j
        }
        const ArrtoOBJ=(arr,col)=>arr.reduce((acc,el)=>(acc[el[col]]=el,acc),{})
        //const FKs = BS[Typ].FK
        if(Unico){
            dados.forEach(e=>{
                const Novo = Norml(e)
                const IDD  = Novo.Id
                const i    = J[Typ].findIndex(x=>x.Id==IDD)
                if(i!=-1)J[Typ][i] = Novo
                JJ[Typ][IDD] = Novo
            })
        }else{
            J[Typ]    = dados.map(e=>Norml(e,Acc))
            JJ[Typ]   = ArrtoOBJ(J[Typ],'Id')
            for(const col in Acc){JJJ[AA(col)]=Acc[col]}
        }
    }

    function VAL(e){
        const R = d_r(e)
        const val = 
                  ['Edit','Fixo','Sugg','Soma','Bndj'].includes(R.Tm) ?     e.textContent.trim()
                : ['Ssvg','Imgs','Link'              ].includes(R.Tm) ?  Nm(e).trim()
                : ['Valr','Mdds','Auto','Sync'       ].includes(R.Tm) ? Num(e.textContent.trim())
                : ['Data','Inpt','Slct','Text'       ].includes(R.Tm) ?     e.value
                : R.Tm==='Chek' ? e.checked
                : Is(e,'input') ? e.value
                : R.Tm==='Lixo' ? '-'
                : null
        return val
    }

//===========================TEMPLATE===========================
    
    const IcnEtp=Etp=>{
        if(!Etp){return ''}
        return `<div class="Rltv" onclick="ShowBndj(_td(this));RenderSVVG(_td(this))" style="fill:rgb(${Etp.Dark})">${SVGEtapas[Etp.Stts]}</div>
                <div class="BndjTBL MySelect BNdj Abslt none Cl"><a>${SVG.Ponta}</a><span class="Cl"></span></div>`
    }
    const IcnEtp2=Etp=>{
        if(!Etp){return ''}
        return `<div class="Rltv" onclick="ShowBndj(_td(this));RenderSVVG(_td(this))" style="fill:${CorSttsGRAD[Etp.Resta]}">${SVGEtapas["OK"]}</div>
                <div class="BndjTBL MySelect BNdj Abslt none Cl"><a>${SVG.Ponta}</a><span class="Cl"></span></div>`
    }
    const GrifTxt=(t,Regex)=>{
        if(!Regex){return t} ; const [Rx,Aa,_C] = Regex
        const Rgx=new RegExp(_C?Rx:Acnto3(Rx),Aa?'':'i')
        const m=Rgx.exec(t); if(!m)return t; const i=m.index,f=i+m[0].length
        return t.slice(0,i)+`<strong>${t.slice(i,f)}</strong>`+t.slice(f)
    }
    function Destak(j,R){ // Pintar o Destaque da Linha de acordo com o Status do Registro
        if(!j.Stts){return ''}
        return BSJsn(d_r(R).Ty,d_r(R).Cl).CLS.includes('Destk') ? `style="background:rgb(${j.Stts.Dark});color:${j.Stts.Texto}"` : ''
    }
    const Tm_Tm = {
        Lixo:(e,R,Rgx  )=>`<img      data-R="${R}" name="${e}" class="P-P PT HOV"  onclick="SB_RmvROW(this,'${d_r(R).Ty}','${d_r(R).Id}')" src="./CrudSB/Lixo.webp">`,
        Fixo:(e,R,Rgx  )=>`<p        data-R="${R}" name="${e}" class="P-P Ct" >${GrifTxt(e,Rgx)}</p>`,
        Ssvg:(e,R,Rgx  )=>`<p        data-R="${R}" name="${e}" class="P-P Ct" ></p>${IcnEtp(e)}`,
        Svg2:(e,R,Rgx  )=>`<p        data-R="${R}" name="${e}" class="P-P Ct" ></p>${IcnEtp2(e)}`,
        Auto:(e,R,Rgx,j)=>`<p        data-R="${R}" name="${e}" class="P-P Ct PT" onclick="CtrlSoma(this)" ${Destak(j,R)}>${GrifTxt(e?RS(e):'-',Rgx)}</p>`,       
          RS:(e,R,Rgx,j)=>`<p        data-R="${R}" name="${e}" class="P-P Ct PT" onclick="CtrlSoma(this)" ${Destak(j,R)}>${GrifTxt(e==0?'-':RS(e),Rgx)}</p>`,
        Edit:(e,R,Rgx  )=>`<p        data-R="${R}" name="${e}" class="P-P Ct" contenteditable onkeydown="EntBlr(this)" onblur="DTV(this);EditCell(this)" oncontextmenu="SELE(event,this)" onfocus="ATV(this)">${GrifTxt(e,Rgx)}</p>`,
        Valr:(e,R,Rgx  )=>`<p        data-R="${R}" name="${e}" class="P-P Ct" contenteditable onkeydown="EntBlr(this)" onblur="DTV(this);EditCell(this)" oncontextmenu="SELE(event,this)" onfocus="ATV(this);CurAll(this)" oninput="Mask.RS(this) ">${GrifTxt(e?RS(e):'R$ -',Rgx)}</p>`,
        Mdds:(e,R,Rgx  )=>`<p        data-R="${R}" name="${e}" class="P-P Ct" contenteditable onkeydown="EntBlr(this)" onblur="DTV(this);EditCell(this)" oncontextmenu="SELE(event,this)" onfocus="ATV(this);CurAll(this)" oninput="Mask.Num(this)">${GrifTxt(e?Cm(e):''    ,Rgx)}</p>`,
        Text:(e,R,Rgx  )=>`<textarea data-R="${R}" name="${e}" class="P-P Ct" onclick="!this.closest('.FModal') && MODAL(Inn(Pai(this)))" onkeydown="EntBlr(this)" onblur="DTV(this);EditCell(this)" oncontextmenu="SELE(event,this)" onfocus="ATV(this)">${e}</textarea>`, // só deve entrar no Modal TextArea se der 2 Clicks        
        Imgs:(e,R,Rgx  )=>`<img      data-R="${R}" name="${e}" class="P-P"    loading="lazy" draggable="false" src="${e?e.includes('.svg')?`${BASE_URL}${e.replace('Arte/','LowSVG/').replace('.svg','.webp')}`:`${BASE_URL2}${e}${src20}`:`./CrudSB/Upld.webp`}" onclick="MODAL(AbrirImg(this,'${R}','${e}'))">`,       
        Chek:(e,R,Rgx  )=>`<input    data-R="${R}" name="${e}" class="P-P Ct" onchange="EditCell(this)" type="checkbox" ${ArrBolean(e)?'checked':Bool(e)?'checked':''}>`,
        Slct:(e,R,Rgx  )=>`<select   data-R="${R}" name="${e}" class="P-P Ct" onchange="EditCell(this)">${Tm_Opt(O[BsJs(d_r(R).Ty,d_r(R).Cl,'TH').split('-')[1]]||[],e)}</select>`,
        MySl:(e,R,Rgx   )=>`${Tm_Select2(e,R,ObjKey(Buxa),'Tipo')}`,
        MySl3:(e,R,Rgx,j)=>`${Tm_Select2(e,R,Buxa[j.Serv]|| [""])}`,
        Data:(e,R,Rgx  )=>`<p class="P-P Ct h100" name="${e?YMD(e):e}" onclick="TrcFih2(this,$('input',Pai(this)))">${BrevData(e?DMY(e):e||'')}</p><input type="date" data-R="${R}" class="NONE" value="${e?YMD(e):e}" onchange="EditCell(this)" onblur="Inn($('p',Pai(this)),YMD(this.value));TrcFih2(this,$('p',Pai(this)))">`,
        OKAY:(e,R,Rgx  )=>['Add','Rmv'].map(E=>`<img data-R="${R}" class="P-P PT HOV" name="${e}" onclick="LinkaR(this,'${E=='Rmv'?'null':d_r(R).Id}')" src="./CrudSB/${E}Link.webp">`).join(''),
        Bndj:(e,R)=>Tm_Bndj(R,getArr(e)),
        Link:(e,R,Rgx  )=>{
            const Place = d_r(R).Cl
            return e!=''? Tm_Bndj(R,getArr(e))
            : `<div class="Rltv">
                    <p class="P-P" data-R="${R}" onclick="ShowBndj(_td(this));Tm_Sugg($('input',Pai(this)),'${R}')" name="${e}">${e==''?'-':e}</p>
                    <div class="BndjSUG MySelect BNdj Abslt none Cl">
                        <a>${SVG.Ponta}</a>
                        <input class="Stky" placeholder="${Place}" ${Place=='Clnt'?`oninput="Tm_Sugg(this,'${R}')"`:`onkeydown="KeyEntr(()=>Tm_Sugg(this,'${R}'))"`}>
                        <span class="Sugg Cl"></span>
                        <button class="Mini" onclick="Prov_Grad('${d_r(R).Ty}','${d_r(R).Id}')">Provavel Grad</button>
                        <button onclick="SB_Link(this,Vll($('input',Pai(this))),'${R}')">Adicionar +</button>
                    </div>
                </div>`
        },
    }
    const CSS_STTS  =(Typ,j)=>{ //Corrigir esta Gambiarra e Encurtar isso tudo pra uma coisa só
        const CSS_  =(e,col)=>{if(TemKey(e,col) && IsObj(e[col])){return `style="background:${e[col].BkPcy};color:${e[col].TxPcy}"`}else{return ''}}
        //const CSS_Stts2 =(e,col)=>{if(TemKey(e,'Sttts') && IsObj(e['Sttts'])){return `style="background:${e['Sttts'].BkPcy};color:${e['Sttts'].TxPcy}"`}else{return ''}}
        const CSS_Stts3 =e=>{return `style="background:${e};color:black"`}
        return Typ=='GRAD' ? CSS_Stts3(CorSttsGRAD2[j?.Stts?.Resta])
             : Typ=='ARTE' ? CSS_(j,'Sttts')
             :               CSS_(j,'Stts')
    }
    const Tm_Sklt   =Typ=>For(16).map(()=>`<tr>${For(10).map(()=>`<td><div class="Sklt"></div></td>`).join('')}</tr>`).join('') // Esqueleto
    const Tm_R      =(Typ,Id,Col )=>`${Typ}-${Id}-${Col}-${BSJsn(Typ,Col)?.TM}-_-_` // esses 2 Ultimos _-_ acho q ja da pra remover
    const Tm_Td     =(Typ,Id,Col,Val,x,Rgx,j)=>{const _R=Tm_R(Typ,Id,Col) ; if(Id=='--'){return ''} ; return `<td class="${BSJsn(Typ,Col)?.CLS} Rltv ${NoneGrup(Typ,Col,j.Grup)}" ${ColSpan(Typ,Col,j.Grup)} style="grid-area:${ABC[x]}" onclick="FocoImg('${Typ}','${j.Id}')">${Tm_Tm[d_r(_R).Tm](Val,_R,Rgx,j)}</td>`}
    const Tm_Tr     =(Typ,Arr,Rgx)=>Arr.map(j=> j ? `<tr class="tr-${j.Id}" ${CSS_STTS(Typ,j)}>${OrdCols(j,BS[Typ].Orden).map(([Col,Val],x)=>Tm_Td(Typ,j.Id,Col,Val,x,Rgx,j)).join('')}</tr>`:'').join('')
    const Tm_tdFoot =(Typ,Arr    )=>Arr.map(col=> `<td data-R="${Tm_R(Typ,'Foot',col)}" class="Rltv ${BSJsn(Typ,col)?.CLS.includes('none')?'none':''}"></td>`).join('')
    const Tm_tbody  =(Typ,Arr,Rgx)=>Inn($(`#H_${Typ} > tbody`),Tm_Tr(Typ,Arr||J[Typ],Rgx))

//===========================IMAGENS===========================

    async function ImgUPP(Btn,Div,Past,Nome,R){
        const [Typ,Id,Col]=R.split('-')
        const File=Div._svg
        const SVG=!!File
        if(!SVG&&!Div._img)return

        Btn.disabled=true;Btn.textContent='...'

        let Src=`${Past}/${Nome.replace('.webp','')}.${SVG?'svg':'webp'}`,error
        LOG('Socado',Src)
        try{
            if(SVG){
                error=await Sb_UPLOAD(File,Src,true)
                if(!error){
                    const url=URL.createObjectURL(File)
                    try{
                        const Low=await fetch(await ImgLowQuality(url,'Low')).then(r=>r.blob())
                        error=await Sb_UPLOAD(Low,`LowSVG/${Nome}.webp`,true)
                    }finally{URL.revokeObjectURL(url)}
                }
            }else{
                error=await Sb_UPLOAD(await TratarPrint(Div._img,.7),Src,true)
            }

            if(!error)await Sb_EDIT(Typ,Id,{[Col]:Src})
        }catch(e){error=e;console.error(e)}

        Btn.disabled=false;Btn.textContent=error?'Erro':'Enviado ✓'
    }

    function AbrirImg(img,R,Nome){
        const [Typ,Id,Col] = R.split('-')
        const [Past,nome] = Nome ? Nome.split('/') : [ObjPast[`${Typ}_${Col}`],`${Id}`]
        const Clos = `this.closest('.Print_Img')`

        return `<div class="MdalIMG Print_Img Cl Gap" tabindex="-1" onpaste="ColarPrint(event,this)">
            <div class="Ct"> <p>Nome: ${Past}/${nome}</p><p>Id: ${Id}</p> </div>
            <img src="${BASE_URL}${Past}/${nome}">

            <div class="Print_Drop" onclick="${Clos}.focus()" ondblclick="$('input',this).click()"
            ondragover="event.preventDefault();this.classList.add('Drag')" ondragleave="if(!this.contains(event.relatedTarget))this.classList.remove('Drag')" ondrop="DropIMG(event,this)">
                <span>＋<br>Arraste ou cole uma imagem<br>Duplo clique para selecionar</span>
                <canvas></canvas>
                <input type="file" onchange="SellFilesIMG(this.files[0],${Clos})" accept="image/*">
            </div>

            <div class="casusa Ct gap">
                <button onclick="Cropar(     ${Clos}                           )">Cropar</button>
                <button onclick="ImgUPP(this,${Clos},'${Past}','${nome}','${R}')">${Nome?'Trocar Imagem':'Enviar Imagem'}</button>
            </div>  
        </div>`
    }

    function DropIMG(e,Eu){
        e.preventDefault();Eu.classList.remove('Drag')
        const Div=Eu.closest('.Print_Img')
        Div.focus()
        return SellFilesIMG(e.dataTransfer.files[0],Div)
    }

    async function SellFilesIMG(File,Div){
        if(!File||!File.type.startsWith('image/'))return
        if(RxExt(File.name)!='svg')return ColarPrint(File,Div)

        const url=URL.createObjectURL(File),im=new Image()
        try{
            im.src=url;await im.decode()
            await ColarPrint(await createImageBitmap(im),Div)
            Div._svg=File
        }finally{URL.revokeObjectURL(url)}
    }

    async function Sb_UPLOAD(file,nome,Upst){ // Upst true e false Permitir ou n Subistituir Img
        let {error} = await supaBASE.storage.from('uploads').upload(nome,file,{upsert:Upst}) 
        if  (error) {ERR("Erro no upload:", error.message) ; alert("Erro ao enviar: "+error.message)}
        else{LOG('✔️ Arquivo enviado!',nome)}
        return error
    }

    async function Sb_UP_File(Inpt,Nome){ // Enviar Varios Arquivos (Inpt = input type=file, Nome = Nome do arquivo sem extensão)
        for(let i=0;i<Inpt.files.length;i++){
            const f=Inpt.files[i],Ext=RxExt(f.name),NomeFinal=`${Nome}_${i}`
            J.ARQS ??= {}
            J.ARQS[NomeFinal]=f.name
            Sb_UPLOAD(f,`Files/${NomeFinal}.${Ext}`,true)
        }
    }

    async function Sb_DEL_IMG(src){ // não to usando por enquanto, mas é bom ter
        let {error} = await supaBASE.storage.from('uploads').remove(`${p}/${src}`)
        if  (error) {ERR("Erro ao excluir:",error.message) ; alert("Erro ao excluir: "+error.message)}
        else {LOG('🗑️ Arquivos excluído!',src)}
    }

//===========================LINK===========================

    function ShowBndj(div,Typ){ // div é onde eu cliquei, Typ nome da Tabela
        function GambiarraAdd(div){Add(_tr(div),'Hoov') ; $$(':scope > td',_tr(div)).forEach(e=>Add(e,'Hoov'))} // HOROZOZA fazer de tudo pra tirar! (remover o hov q faz a saturação da tr)
        function GambiarraRmv(div){Rmv(_tr(div),'Hoov') ; $$(':scope > td',_tr(div)).forEach(e=>Rmv(e,'Hoov'))} // HOROZOZA fazer de tudo pra tirar! (adicionar o hov q faz a saturação da tr)
        const el = $('.BNdj', div)
        Tog_N(el);GambiarraAdd(div)
        ClickForaa(el,div,()=>{Add_N(el);/*GambiarraRmv(div)*/}) // não remover a GAMBIARRA se a próxima bandeija estiver na msm tr
    }
//===========================RETORNOS DE TABELAS===========================

    async function SB_GETT_JS(Typ){
        const {data,error}=await supaBASE.from(Typ).select('*').order('Id',{ascending:false});
        if(error)return LOG(error);
        MyAlert(`✔️ Get(${Typ})`);
        return data;
    }

    async function SB_GETT(Typ,Filt=null){
        const {data,error}=await supaBASE.rpc('sb_gett',{p_typ:Typ,p_filt:Filt});
        if(error){console.error(error);return []}
        return data||[]
    }

    async function SB_Uniq(Typ,Col){ // Retorna Valores Únicos de uma Coluna
        const {data,error}=await supaBASE.rpc('sb_uniq',{p_typ:Typ,p_col:Col});
        if(error){console.error(error);return []}
        return data||[];
    }

    async function Dash(Typ,Col,Modo,Col2=null,Periodo={}){
        const Meses=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const {Mes,Ano}=Periodo;
        const mes=Mes==null?null:Meses.indexOf(Mes)+1;

        if(Mes!=null&&!mes)throw Error('Mês inválido: '+Mes);

        const {data,error}=await supaBASE.rpc('dash',{
            typ:Typ,col:Col,modo:Modo,col2:Col2,
            periodo:{ano:Ano??null,mes}
        });
        if(error)throw error;
        return data;
    }

    async function Get_Resumo(Periodo){
        const Meses=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const {Mes,Ano}=Periodo;
        const mes=Mes==null?null:Meses.indexOf(Mes)+1;
        if(Mes!=null&&!mes)throw Error('Mês inválido: '+Mes);

        const {data,error}=await supaBASE.rpc('dash_resumo',{
            periodo:{ano:Ano??null,mes}
        });
        if(error)throw error;
        return data;
    }
    
    async function GetUnique(Typ,Col){
        const {data,error}=await supaBASE.rpc('valores_unicos',{tabela:Typ,colunas:Col});
        if(error)throw error;
        LOG(data)
        return data;
    }

    //===========================CRUD===========================

    function EdtCel_DOM(Typ,Id,Cl){LOG('Editar várias colunas no DOM')}
    function RmvRow_DOM(Typ,Id   ){$$(`#H_${Typ} .tr-${Id}`).forEach(tr=>{tr.remove()})}
    function AddRow_DOM(Typ,Arr  ){PrePos($(`#H_${Typ} > tbody`),Tm_Tr(Typ,Arr),'<')} // Adicionar em todas tbm (Inclui Bndj e Fora da Bndj)
    async function SB_AddROW(Typ,obj={}){     // ⭐⭐⭐⭐⭐
        if(['PDDS','CLNT','ARTE'].includes(Typ)){ // essas são Int8
            const {data,error}=await supaBASE.rpc('add_row',{tbl:Typ,dados:obj})
            LOG('datta',data,error)
            __NULL(data)
            AddRow_DOM(Typ,[data])
            RT_Add.add(`${Typ}_${data.Id}`) ; MyAlert(`SB_ADD(${Typ},${data.Id})`)
            return data.Id
        }
    }
    async function SB_RmvARTE(Typ,Id){
        LOG(`del_arte(${Typ},${Id})`)
        const {data}=await supaBASE.rpc('del_arte',{p_tabela:Typ,p_id:String(Id)})
        if(!data?.success){return false}
        const {data:files=[]} = await supaBASE.storage.from('uploads').list('Dsng')
        const rmv = files.filter(f=>f.name.startsWith(String(Id))).map(f=>`Dsng/${f.name}`)
        rmv.length && await supaBASE.storage.from('uploads').remove(rmv)
        return true
    }
    async function SB_RmvROW(Eu,Typ,Id,Origem){         // ⭐⭐⭐⭐⭐
        if(['ARTE','RASC'].includes(Typ)){SB_RmvARTE(Typ,Id)}
        else{await supaBASE.from(Typ).delete().eq('Id',Id)}
        if(!Origem){_tr(Eu).remove() ; RmvRow_DOM(Typ,Id); RT_Rmv.add(`${Typ}_${Id}`)} // se não tiver origem então estou na Tabela, só pagina de ARTE que usa ORIGEM
        LOG([Typ,Id])
        MyAlert(`SB_DLT(${Typ},${Id})`)
    }
    function EditCell(e,val=null,RT){         // ⭐⭐⭐⭐⭐
        const V = val == "" ? "" : val =='null' ? null : (val || VAL(e))
        if(V==Nm(e)){return} // não foi Aterado
        const R = d_r(e)
        LOG(R.Ty,R.Id,{[R.Cl]:V})
        if(!RT){Sb_EDIT(R.Ty,R.Id,{[R.Cl]:V})}
    }
    async function Sb_EDIT(Typ,Id,Obj,Alert){ // ⭐⭐⭐⭐⭐
        try{const {error}=await supaBASE.from(Typ).update(Obj).eq('Id',Id)
            if(error){ERR('Erro ao atualizar:',error)}
            else     {MyAlert(Alert||`✏️ SB_EDIT(${Typ},${Id},${JSON.stringify(Obj)})`)}
        } catch(err) {ERR('Erro:',err) ; MyAlert('Erro ao atualizar Celula')}
    }
    function Supa_RealTime(crud,New,Typ,Old){ // ⭐⭐⭐⭐⭐
        if(crud==='INSERT'){
            const k=`${Typ}_${New.Id}` ; if(RT_Add.has(k)){RT_Add.delete(k) ; return}
            AddRow_DOM(Typ,[New])      ; MyAlert(`🌐 Rt_NewRow(${Typ },${New.Id})`)
        }   
        if(crud==='DELETE'){
            const k=`${Typ}_${Old.Id}` ; if(RT_Rmv.has(k)){RT_Rmv.delete(k) ; return}
            RmvRow_DOM(Typ,Old.Id)     ; MyAlert(`🌐 Rt_NewRow(${Typ },${Old.Id})`)
        }
        if(crud==='UPDATE'){
            //RmvRow_DOM(Typ,New.Id,Cols)
        }
    }
    async function Sb_EDITJSON(tbl,uid,col,path,Valor){
        try{const {error}=await supaBASE.rpc('editar_json',{tbl,uid,col,path,valor:Valor})
            if(error){ERR('Erro ao atualizar:',error) ; MyAlert('Erro ao atualizar JSON')}
            else     {LOG(`💾✏️ SB_EDITJSON(${tbl},${uid},${col})`) ; MyAlert(`"${path.at(-1)}" Editado!`)}
        }catch(err)  {ERR('Erro:',err) ; MyAlert('Erro ao atualizar JSON')}
    }
    function RenderBS(Typ){
        const List=['COL','TM','TH','FOOT','CLS','NONE','SRC'] // ['COL','TM','CLS','NONE','SRC','TH','LINK','LnkEX','FOOT','DPCK','COR','AUTO']
        const Obj=BS[Typ].Json
        const Edit=(k,k2)=>`contenteditable onblur="UpdateJSON('${Typ}','${k}','${k2}',this)"`
        const Keys=ObjKey(Obj)
        Tog_N($(`#InfoBS_${Typ}`))
        Inn($(`#InfoBS_${Typ}`),`
            <div class="InfoBS w95 Ct Gap">${
                ObjEtr(BS[Typ]).map(([k,v])=>{if(['Id','Tabela','Json'].includes(k)){return ''}
                return `<div><p>${k}:</p><div contenteditable>${v}</div></div>`}).join('')}</div>
            <table class="w100">
                <thead><tr><th>.</th>${Keys.map(k=>`<th ${Edit(k,'KEY')}>${k}</th>`).join('')}</tr></thead>
                <tbody>${List.map(p=>`<tr><th class="SB_ID">${p}</th>${Keys.map(k=>`<td ${Edit(k,p)}>${Obj[k]?.[p]??''}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>`
        )
    }
    function UpdateJSON(Typ,key,prop,el){
        const Row=BS[Typ]
        let val=el.innerText
        const json=typeof Row.Json=='string'?JSON.parse(Row.Json):structuredClone(Row.Json)
        if(prop=='KEY'){
            val=val.trim()
            if(!val || val==key || json[val]) return
            json[val]=json[key]
            delete json[key]
        }else{
            if(!json[key] || json[key][prop]==val) return
            json[key][prop]=val
        }
        Sb_EDIT('BS',Row.Id,{Json:Row.Json=json})
    }
    function FiltRel(Rel,Cols,Modo='and'){
        const Conv=o=>{
            if(Array.isArray(o))return o.map(Conv);

            if(o&&typeof o==='object'){
                if('relation'in o)return {relation:o.relation,where:Conv(o.where)};
                if('not'in o)return {not:Conv(o.not)};
                if('and'in o)return {and:o.and.map(Conv)};
                if('or'in o)return {or:o.or.map(Conv)};

                const filtros=Object.entries(o).map(([chave,v])=>{
                    const [,neg,field,sufixo]=chave.match(/^(!)?(.+?)(>=|<=|!=|~~|>|<|~)?$/);
                    const ops={'>=':'gte','<=':'lte','>':'gt','<':'lt','!=':'neq','~':'ilike','~~':'ilike'};
                    const op=ops[sufixo]||(v===null?'isnull':Array.isArray(v)?'in':'eq');

                    const value=sufixo==='~~'
                        ? v
                        : op==='ilike'
                            ? `%${String(v).replace(/[\\%_]/g,'\\$&')}%`
                            : v;

                    const filtro={field,op,...(op==='isnull'?{}:{value})};
                    return neg?{not:filtro}:filtro;
                });

                return filtros.length===1?filtros[0]:{[Modo]:filtros};
            }
            return o;
        };

        const where=Conv(Cols);
        return Rel?{relation:Rel,where}:where;
    }
    async function SB_Get_Filt (Typ,col){
        const {data      } = await supaBASE.rpc('get_unique_col',{t:Typ,c:col}) ; FF[`${Typ}${col}`]=data
    }
    async function Provavel_Grad(tabela,Id,Forn,Descrip){
        const {data,error} = await supaBASE.rpc('provavel_grad',{tabela, id:Id, forn:Forn, descrip:Descrip});
        if(error) throw error;return data;
    }