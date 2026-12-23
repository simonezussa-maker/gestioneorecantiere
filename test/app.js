(() => {
  'use strict';
  const DB_NAME='registro-ore-pwa-test', STORE='state', KEY='main', TYPES=['LAVORO','MALATTIA','FERIE','PERMESSO','CONGEDO'], ACTIVE_WORKSPACE_PREFIX='registro_ore_test_active_workspace:';
  const $=id=>document.getElementById(id);
  const uid=prefix=>`${prefix}_${crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+Math.random().toString(36).slice(2)}`;
  const freshDb=()=>({nomeOperaio:'Operaio Non Specificato',orePredefiniteRapportino:8.5,tariffaStraordinarioEuroOra:0,clienti:[],rapportini:[],listaSpesa:[],quadriSalvati:[]});
  const catalogoMateriali=[
    ['CAV-1P5','Cavo unipolare 1,5 mm²','Cavi','m'],['CAV-2P5','Cavo unipolare 2,5 mm²','Cavi','m'],['CAV-4','Cavo unipolare 4 mm²','Cavi','m'],['CAV-6','Cavo unipolare 6 mm²','Cavi','m'],['CAV-10','Cavo unipolare 10 mm²','Cavi','m'],['CAV-16','Cavo unipolare 16 mm²','Cavi','m'],['CAV-25','Cavo unipolare 25 mm²','Cavi','m'],['CAV-35','Cavo unipolare 35 mm²','Cavi','m'],['CAV-50','Cavo unipolare 50 mm²','Cavi','m'],
    ['FG16-3G10','Cavo FG16 3G10 mm²','Cavi','m'],['FG16-3G15','Cavo FG16 3G1,5 mm²','Cavi','m'],['FG16-3G25','Cavo FG16 3G2,5 mm²','Cavi','m'],['FG16-3G4','Cavo FG16 3G4 mm²','Cavi','m'],['FG16-3G6','Cavo FG16 3G6 mm²','Cavi','m'],['FG16-5G15','Cavo FG16 5G1,5 mm²','Cavi','m'],['FG16-5G25','Cavo FG16 5G2,5 mm²','Cavi','m'],['FG16-5G4','Cavo FG16 5G4 mm²','Cavi','m'],['FG16-5G6','Cavo FG16 5G6 mm²','Cavi','m'],
    ['COAX-TV','Cavo coassiale TV 75 Ω','Antenna TV','m'],['COAX-SAT','Cavo coassiale SAT 75 Ω','Antenna TV','m'],['CONN-F','Connettore antenna tipo F','Antenna TV','pz'],['PRESA-SAT-TV','Presa TV/SAT','Antenna TV','pz'],['PART-ANT','Partitore antenna','Antenna TV','pz',['2 vie','3 vie','4 vie']],['DER-ANT','Derivatore antenna','Antenna TV','pz',['1 uscita','2 uscite','4 uscite']],['AMPL-ANT','Amplificatore antenna','Antenna TV','pz'],
    ['CIT-4','Cavo citofonico 4 conduttori','Citofonia','m'],['CIT-6','Cavo citofonico 6 conduttori','Citofonia','m'],['CIT-8','Cavo citofonico 8 conduttori','Citofonia','m'],['CIT-INT','Citofono interno','Citofonia','pz'],['VID-CIT-INT','Videocitofono interno','Citofonia','pz'],['CIT-PL','Pulsantiera citofonica','Citofonia','pz'],['CIT-ALIM','Alimentatore per citofono','Citofonia','pz'],['CIT-LOCK','Elettroserratura portone','Citofonia','pz'],['DAT-CAT6','Cavo dati Cat 6 U/UTP','Rete dati','m'],['DAT-CAT6-FTP','Cavo dati Cat 6 schermato F/UTP','Rete dati','m'],
    ['TUB-16','Tubo corrugato Ø16','Tubi flessibili','m'],['TUB-20','Tubo corrugato Ø20','Tubi flessibili','m'],['TUB-25','Tubo corrugato Ø25','Tubi flessibili','m'],['TUB-32','Tubo corrugato Ø32','Tubi flessibili','m'],['TUB-RIGIDO','Tubo rigido in PVC','Tubi rigidi','m',['Ø16','Ø20','Ø25','Ø32','Ø40','Ø50']],['CAN-20','Canalina 20×10','Canaline','m'],['CAN-30','Canalina 30×15','Canaline','m'],['CAN-40','Canalina 40×25','Canaline','m'],
    ['SC-3M','Scatola da incasso 3 moduli','Incasso','pz'],['SC-4M','Scatola da incasso 4 moduli','Incasso','pz'],['SC-6M','Scatola da incasso 6 moduli','Incasso','pz'],['SC-DER','Scatola di derivazione in PVC rigido','A parete','pz',['PT4','PT5','PT6','PT7','PT8','PT9','PT10']],
    ['PRESA-16','Presa 2P+T 16 A','Frutti','pz'],['PRESA-SCHUKO','Presa 2P+T tipo Schuko','Frutti','pz'],['PRESA-UNEL','Presa universale 10/16 A','Frutti','pz'],['PRESA-TV','Presa TV coassiale','Frutti','pz'],['PRESA-USB','Presa USB da incasso','Frutti','pz'],['INT-1P','Interruttore unipolare','Frutti','pz'],['INT-2P','Interruttore bipolare','Frutti','pz'],['DEV-1P','Deviatore','Frutti','pz'],['INV-1P','Invertitore','Frutti','pz'],['PUL-NA','Pulsante normalmente aperto','Frutti','pz'],['PUL-NC','Pulsante normalmente chiuso','Frutti','pz'],['PRESA-DATI','Presa dati RJ45','Frutti','pz'],['PLACCA-3','Placca 3 moduli','Incasso','pz'],['SUP-3','Supporto 3 moduli','Incasso','pz'],['TAPPO','Tappo copriforo','Incasso','pz'],
    ['MOR','Morsetto di collegamento','Connessioni','pz',['1,5 mm²','2,5 mm²','4 mm²','6 mm²','10 mm²','16 mm²','25 mm²','35 mm²']],['CAPICORDA','Capicorda isolati assortiti','Connessioni','pz'],['PUNTALINO','Puntalini per cavo','Connessioni','pz'],['PRESSACAVO','Pressacavo','Connessioni','pz'],
    ['DIN-35','Guida DIN 35 mm','Quadri','m'],['QUADRO-12','Centralino 12 moduli','Quadri','pz'],['QUADRO-24','Centralino 24 moduli','Quadri','pz'],['QUADRO-36','Centralino 36 moduli','Quadri','pz'],['QUADRO-54','Centralino 54 moduli','Quadri','pz'],['QUADRO-72','Centralino 72 moduli','Quadri','pz'],['QUADRO-108','Centralino 108 moduli','Quadri','pz'],
    ['MT','Interruttore magnetotermico','Quadri','pz',[],'magnetotermico'],['DIFF','Interruttore differenziale puro','Quadri','pz',[],'differenziale'],['MTD','Magnetotermico differenziale','Quadri','pz',[],'magnetotermicoDifferenziale'],['SPD-2P','Scaricatore di sovratensione 2P','Quadri','pz'],['BARRA-PETTINE','Barra di cablaggio / pettine','Quadri','pz'],['MOR-DIN','Morsettiera modulare su guida DIN','Quadri','pz'],['PORTAFUS','Portafusibile modulare','Quadri','pz'],['FUS-10X38','Fusibile 10×38','Quadri','pz'],['OROLOGIO','Interruttore orario modulare','Quadri','pz'],['TRASF-12','Trasformatore per quadro','Quadri','pz'],['ALIM-24','Alimentatore 24 V','Quadri','pz'],['MOR-DIST','Morsettiera di distribuzione','Quadri','pz'],['FASC-200','Fascetta cablaggio 200 mm','Fissaggio','pz'],['TASSELLO','Tassello con vite','Fissaggio','pz'],['NASTRO-ISOL','Nastro isolante','Fissaggio','pz'],['LAMP-LED','Lampada LED','Illuminazione','pz'],['FARETTO','Faretto da incasso','Illuminazione','pz']
  ].map(([codice,nome,categoria,unita,varianti=[],protezione=''])=>({codice,nome,categoria,unita,varianti,protezione}));
  const coloriCavoUnipolare=['Blu','Marrone','Nero','Grigio','Giallo/verde','Verde','Rosso','Arancione','Viola','Bianco','Altro'],coloriTuboCorrugato=['Grigio','Nero','Bianco','Blu','Rosso','Altro'],marcheMateriali=['BTicino','Vimar','Gewiss','Legrand','Schneider Electric','ABB','Siemens'];
  const ampereProtezione=['6 A','10 A','16 A','20 A','25 A','32 A','40 A','50 A','63 A','80 A','100 A'],poliProtezione=['1P','1P+N','2P','3P','3P+N','4P'],curveProtezione=['B','C','D'],classiDifferenziale=['AC','A','F','B'],sensibilitaDifferenziale=['10 mA','30 mA','100 mA','300 mA','500 mA'];
  const pgThreadSizes=[['PG 7',12.5,1.27],['PG 9',15.2,1.41],['PG 11',18.6,1.41],['PG 13.5',20.4,1.41],['PG 16',22.5,1.41],['PG 21',28.3,1.588],['PG 29',37,1.588],['PG 36',47,1.588],['PG 42',54,1.588],['PG 48',59.3,1.588]];
  const BACKUP_FORMAT='registro-ore-backup',BACKUP_VERSION=3,MAX_BACKUP_BYTES=50*1024*1024,MAX_PHOTO_BYTES=2*1024*1024,MAX_BACKUP_PHOTOS=1000,PRE_IMPORT_KEY='pre-import',CLOUD_SNAPSHOT_KEY='pre-cloud-sync';
  const deviceLabels={magnetotermico:'Magnetotermico','magnetotermico-differenziale':'Magnetotermico differenziale',differenziale:'Differenziale',sezionatore:'Sezionatore','scaricatore-spd':'Scaricatore SPD','portafusibile':'Portafusibile','protezione-motore':'Protezione motore',contattore:'Contattore',rele:'Relè',orologio:'Orologio temporizzatore','orologio-astronomico':'Orologio astronomico','rele-passo-passo':'Relè passo-passo','selettore-012':'Selettore a camme 0-1-2','commutatore-inversione':'Commutatore inversione motore','commutatore-stella-triangolo':'Commutatore stella-triangolo','pulsante-modulare':'Pulsante modulare NO/NC','spia-modulare':'Spia LED modulare',trasformatore:'Trasformatore',alimentatore:'Alimentatore AC/DC','contatore-energia':'Contatore energia','selettore-voltmetro':'Selettore voltmetro','selettore-amperometro':'Selettore amperometro','barra-pettine':'Barra pettine','barra-neutro':'Barra neutro','barra-terra':'Barra terra',morsettiera:'Morsettiera','morsettiera-distribuzione':'Morsettiera di distribuzione','blocco-distribuzione':'Blocco di distribuzione',altro:'Personalizzato'};
  const deviceAliases={'magnetotermico':'magnetotermico','interruttore magnetotermico':'magnetotermico','magnetotermico differenziale':'magnetotermico-differenziale','differenziale':'differenziale','interruttore differenziale':'differenziale','sezionatore':'sezionatore','scaricatore spd':'scaricatore-spd','portafusibile':'portafusibile','protezione motore':'protezione-motore','contattore':'contattore','relè':'rele','rele':'rele','orologio temporizzatore':'orologio','orologio astronomico':'orologio-astronomico','relè passo-passo':'rele-passo-passo','selettore a camme 0-1-2':'selettore-012','commutatore inversione motore 1-0-2':'commutatore-inversione','commutatore stella-triangolo 0-y-δ':'commutatore-stella-triangolo','pulsante modulare no/nc':'pulsante-modulare','spia led modulare':'spia-modulare','selettore voltmetro':'selettore-voltmetro','selettore amperometro':'selettore-amperometro','trasformatore':'trasformatore','alimentatore ac/dc':'alimentatore','contatore energia':'contatore-energia','barra pettine':'barra-pettine','barra neutro':'barra-neutro','barra terra':'barra-terra','morsettiera':'morsettiera','morsettiera di distribuzione':'morsettiera-distribuzione','blocco di distribuzione':'blocco-distribuzione','barra di cablaggio':'barra-pettine','morsetto su guida din':'morsettiera','personalizzato':'altro'};
  const deviceCategories={magnetotermico:'Protezione','magnetotermico-differenziale':'Protezione',differenziale:'Protezione',sezionatore:'Protezione','scaricatore-spd':'Protezione',portafusibile:'Protezione','protezione-motore':'Protezione',contattore:'Comando',rele:'Comando',orologio:'Comando','orologio-astronomico':'Comando','rele-passo-passo':'Comando','selettore-012':'Comando','commutatore-inversione':'Comando','commutatore-stella-triangolo':'Comando','pulsante-modulare':'Comando','spia-modulare':'Comando',trasformatore:'Alimentazione',alimentatore:'Alimentazione','contatore-energia':'Misura','selettore-voltmetro':'Misura','selettore-amperometro':'Misura','barra-pettine':'Distribuzione','barra-neutro':'Distribuzione','barra-terra':'Distribuzione',morsettiera:'Distribuzione','morsettiera-distribuzione':'Distribuzione','blocco-distribuzione':'Distribuzione',altro:'Personalizzato'};
  let db=freshDb(), selectedType='LAVORO', hours=8.5, year=new Date().getFullYear(), month=new Date().getMonth(), toastTimer, dbHandle, workspaceDbKey=KEY,materialCategoryFilter='Tutte',materialVariantSelections={},materialProtectionSelections={},pendingMaterialDraft=null,pendingMaterialEditId='',pendingCustomMaterial=false,panelDraft=null,panelDraftTarget=null,panelLibraryId='',panelDraftDirty=false,panelExitAfterSave=false,panelZoom=1;
  let cloudMembership=null, pendingRemoteArchive=null, canWriteReports=false, syncTimer=null, cloudPhotoMetadata=[], cloudPhotoMetadataWorkspace='', cloudPhotoMetadataPromise=null, remotePhotoObjectUrls=[], accountMemberships=[], platformMaster=false, memberManageWorkspaceId='', platformWorkspaceRows=[];
  let cloudSyncFlight=null,cloudSyncRunning=false,cloudSyncError='',localSyncRevision=0;
  const monthNames=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
  const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=String(text);return node;};
  function notify(message){const box=$('toast');box.textContent=message;box.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('show'),2600);}
  function openDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
  async function loadDb(){
    try{dbHandle=await openDb();const value=await new Promise((resolve,reject)=>{const tx=dbHandle.transaction(STORE,'readonly');const req=tx.objectStore(STORE).get(KEY);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});if(value){db=normalizeDb(value);return;}}
    catch(error){console.error(error);notify('Archivio locale non disponibile. Controlla le impostazioni di Safari.');}
    try{const old=localStorage.getItem('registro_ore_test_db');if(old){db=normalizeDb(JSON.parse(old));await saveDb();localStorage.removeItem('registro_ore_test_db');return;}}catch(error){console.error(error);}
  }
  function readStoredDb(key){return new Promise((resolve,reject)=>{const tx=dbHandle.transaction(STORE,'readonly'),request=tx.objectStore(STORE).get(key);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);});}
  function writeStoredDb(key,value){return new Promise((resolve,reject)=>{const tx=dbHandle.transaction(STORE,'readwrite');tx.objectStore(STORE).put(value,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
  function activeWorkspaceStorageKey(){const userId=CloudRegistro.currentUserId();return userId?`${ACTIVE_WORKSPACE_PREFIX}${userId}`:'';}
  function workspaceArchiveKey(workspaceId){return `workspace:${CloudRegistro.currentUserId()||'local'}:${workspaceId}`;}
  async function loadWorkspaceLocal(workspaceId){
    if(cloudMembership?.workspace_id)await saveDb(false);
    clearTimeout(syncTimer);workspaceDbKey=workspaceArchiveKey(workspaceId);
    const stored=await readStoredDb(workspaceDbKey),activeKey=activeWorkspaceStorageKey(),lastWorkspace=activeKey?localStorage.getItem(activeKey):null;
    if(stored){db=normalizeDb(stored);localStorage.setItem('registro_ore_test_local_claimed','1');}
    else if(!localStorage.getItem('registro_ore_test_local_claimed')&&lastWorkspace===null){
      db=normalizeDb(db);await writeStoredDb(workspaceDbKey,db);localStorage.setItem('registro_ore_test_local_claimed','1');
    }else db=freshDb();
    if(activeKey)localStorage.setItem(activeKey,workspaceId);
    await writeStoredDb(KEY,db);hours=remainingHoursForDate();updateHours();renderAll();
  }
  async function saveDb(syncCloud=true){
    try{await writeStoredDb(KEY,db);if(workspaceDbKey!==KEY)await writeStoredDb(workspaceDbKey,db);renderAll();if(syncCloud&&cloudMembership?.status==='active'){setWorkspacePendingSync(true);clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncCloudNow(false),800);}return true;}
    catch(error){console.error(error);notify('Salvataggio non riuscito: esporta subito un backup.');return false;}
  }
  function cloudSnapshotKey(){return cloudMembership?.workspace_id?`${CLOUD_SNAPSHOT_KEY}:${CloudRegistro.currentUserId()}:${cloudMembership.workspace_id}`:CLOUD_SNAPSHOT_KEY;}
  function workspaceReadyKey(workspaceId=cloudMembership?.workspace_id){return `registro_ore_test_workspace_ready:${CloudRegistro.currentUserId()}:${workspaceId||'local'}`;}
  function workspaceStampKey(workspaceId){return workspaceReadyKey(workspaceId)+':documentStamp';}
  function rememberWorkspaceStamp(workspaceId,stamp){CloudRegistro.acceptWorkspaceDocumentStamp(stamp);if(stamp)localStorage.setItem(workspaceStampKey(workspaceId),stamp);else localStorage.removeItem(workspaceStampKey(workspaceId));}
  function workspacePendingKey(workspaceId=cloudMembership?.workspace_id){return `registro_ore_test_workspace_pending:${CloudRegistro.currentUserId()}:${workspaceId||'local'}`;}
  function workspaceIsReady(workspaceId){return localStorage.getItem(workspaceReadyKey(workspaceId))==='1';}
  function setWorkspaceReady(workspaceId,ready=true){localStorage.setItem(workspaceReadyKey(workspaceId),ready?'1':'0');}
  function workspaceHasPendingSync(workspaceId){return localStorage.getItem(workspacePendingKey(workspaceId))==='1';}
  function setWorkspacePendingSync(pending,workspaceId){
    localStorage.setItem(workspacePendingKey(workspaceId),pending?'1':'0');
    if(pending)localSyncRevision++;
    renderCloudSyncStatus();
  }
  function markCloudSyncTime(workspaceId){localStorage.setItem(workspaceReadyKey(workspaceId)+':syncedAt',String(Date.now()));renderCloudSyncStatus();}
  function renderCloudSyncStatus(){
    const node=$('cloud-sync-status');if(!node)return;
    node.hidden=!cloudMembership;if(!cloudMembership)return;
    const pending=workspaceHasPendingSync(cloudMembership.workspace_id),at=Number(localStorage.getItem(workspaceReadyKey()+':syncedAt'));
    const stamp=at?' · '+new Date(at).toLocaleString('it-IT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
    node.classList.toggle('sync-error',Boolean(cloudSyncError));
    let status='Archivio · aggiornamento da verificare';
    if(cloudMembership.status!=='active')status='Archivio in sola lettura';
    else if(!navigator.onLine)status=pending?'Offline · modifiche da inviare':'Offline · ultimo aggiornamento'+stamp;
    else if(cloudSyncRunning)status='Sincronizzazione archivio…';
    else if(cloudSyncError)status='Sync non riuscita · premi Sincronizza';
    else if(pending)status='Modifiche in attesa di invio';
    else if(at)status='Archivio aggiornato'+stamp;
    node.textContent=status;
    $('account-sync').disabled=cloudSyncRunning;
  }
  function preImportSnapshotKey(){return cloudMembership?.workspace_id?`${PRE_IMPORT_KEY}:${CloudRegistro.currentUserId()}:${cloudMembership.workspace_id}`:PRE_IMPORT_KEY;}
  async function saveCloudSnapshot(){const key=cloudSnapshotKey();if(!await readStoredDb(key)){const legacy=localStorage.getItem('registro_ore_test_legacy_snapshot_claimed')?null:await readStoredDb(CLOUD_SNAPSHOT_KEY);await writeStoredDb(key,JSON.parse(JSON.stringify(legacy||db)));if(legacy)localStorage.setItem('registro_ore_test_legacy_snapshot_claimed','1');}$('account-restore').hidden=!cloudMembership||cloudMembership.status!=='active';}
  async function readCloudSnapshot(){return await readStoredDb(cloudSnapshotKey());}
  function setAccountPermissions(membership){
    if(cloudMembership?.workspace_id!==membership.workspace_id){cloudPhotoMetadata=[];cloudPhotoMetadataWorkspace='';cloudPhotoMetadataPromise=null;cloudSyncError='';}
    cloudMembership=membership;void loadAliases();canWriteReports=membership.status==='active'&&Boolean(membership.can_write_reports);
    document.body.classList.toggle('account-readonly',membership.status!=='active');
    document.body.classList.toggle('account-report-readonly',membership.status==='active'&&!canWriteReports);
    document.querySelectorAll('.nav-button').forEach(button=>{
      const screen=button.dataset.screen;
      button.hidden=(membership.status!=='active'&&screen!=='board')||(!canWriteReports&&screen==='entry')||(!membership.can_view_clients&&screen==='register')||(!membership.can_use_utilities&&screen==='tools');
    });
    const label=membership.status==='suspended'?'Account sospeso · sola lettura dei rapportini':`Account ${CloudRegistro.currentUserEmail()} · ${membership.workspace?.name||membership.display_name||'gruppo'}`;
    $('account-label').textContent=label;$('account-bar').hidden=false;
    $('account-restore').hidden=membership.status!=='active';
    $('account-sync').hidden=membership.status!=='active';
    $('account-manage').hidden=membership.status!=='active'||!(membership.can_manage_members||membership.is_admin||membership.is_titular);
    $('account-photo-cloud').hidden=membership.status!=='active'||!(membership.can_view_photos||membership.can_add_photos||membership.can_manage_photos);
    $('account-company').hidden=accountMemberships.length<2;
    $('account-platform-manage').hidden=!platformMaster;
    $('auth-workspaces').hidden=!platformMaster;
    $('add-customer').hidden=membership.status!=='active'||!membership.can_edit_clients;
    renderCustomers();
    if(membership.status!=='active')nav('board');
    renderCloudSyncStatus();
  }
  function puoModificareClienti(){return !cloudMembership||(cloudMembership.status==='active'&&Boolean(cloudMembership.can_edit_clients));}
  function puoEliminareClienti(){return !cloudMembership||(cloudMembership.status==='active'&&Boolean(cloudMembership.can_delete_clients));}
  function mapCloudReports(rows){return rows.map(row=>({id:String(row.id),owner_user_id:row.owner_user_id,inseritoAlle:Date.parse(row.created_at)||0,cloudReportBase:CloudRegistro.reportSignature(row),cloudNew:false,data:String(row.report_date),clienteId:String(row.customer_id||'ASSENTE'),clienteNome:String(row.customer_name||'Non Specificato'),cantiereId:row.site_id||null,cantiereNome:row.site_name||null,internoId:row.internal_id||null,internoCodice:row.internal_code||null,tipologia:String(row.report_type||'LAVORO'),ore:Number(row.hours)||0,note:String(row.notes||''),speseAnticipate:Number(row.expenses)||0}));}
  function keepLocalPhotos(cloudClients){
    const localById=new Map(db.clienti.map(customer=>[customer.id,customer]));
    return cloudClients.map(customer=>{const local=localById.get(customer.id);if(!local)return customer;const localSites=new Map((local.cantieri||[]).map(site=>[site.id,site]));return {...customer,fotoData:local.fotoData||[],fotoCloudIds:local.fotoCloudIds||[],cantieri:(customer.cantieri||[]).map(site=>({...site,fotoData:localSites.get(site.id)?.fotoData||[],fotoCloudIds:localSites.get(site.id)?.fotoCloudIds||[]}))};});
  }
  let pendingReportConflict=null;
  function showReportConflict(conflict){
    if(!conflict||cloudMembership?.workspace_id!==conflict.workspaceId||CloudRegistro.currentUserId()!==conflict.owner)return;
    const local=db.rapportini.find(r=>r.id===conflict.id);
    if(!local||CloudRegistro.localReportSignature(local)!==conflict.wanted)return;
    pendingReportConflict=conflict;
    const describe=r=>r?[
      r.data,r.clienteNome+(r.cantiereNome?' · '+r.cantiereNome:''),
      fmt(r.ore)+' h · Spese €'+fmt(r.speseAnticipate),r.tipologia,r.note||'Nessuna nota'
    ].join('\n'):'Rapportino eliminato dal gruppo.';
    $('report-conflict-local').textContent=describe(local);
    $('report-conflict-remote').textContent=describe(conflict.remote?mapCloudReports([conflict.remote])[0]:null);
    $('report-conflict-modal').hidden=false;
  }
  async function chooseReportConflict(keepLocal){
    const conflict=pendingReportConflict;
    $('report-conflict-modal').hidden=true;pendingReportConflict=null;
    if(!conflict||cloudMembership?.status!=='active'||!canWriteReports||cloudMembership.workspace_id!==conflict.workspaceId||CloudRegistro.currentUserId()!==conflict.owner)return;
    const local=db.rapportini.find(r=>r.id===conflict.id);
    if(!local||CloudRegistro.localReportSignature(local)!==conflict.wanted){notify('Il rapportino locale è cambiato. Premi Sincronizza per confrontare di nuovo.');return;}
    if(keepLocal){
      local.cloudReportBase=conflict.remote?CloudRegistro.reportSignature(conflict.remote):null;
      local.cloudNew=!conflict.remote;
    }else if(conflict.remote){
      const remote=mapCloudReports([conflict.remote])[0];
      db.rapportini=db.rapportini.map(r=>r.id===local.id?remote:r);
    }else db.rapportini=db.rapportini.filter(r=>r.id!==local.id);
    await saveDb();
  }
  function canEditReport(report){return !!report&&(!cloudMembership||(cloudMembership.status==='active'&&canWriteReports&&(!report.owner_user_id||report.owner_user_id===CloudRegistro.currentUserId())));}
  async function syncCloudNow(showSuccess=true){
    if(cloudSyncFlight)return cloudSyncFlight;
    if(!cloudMembership||cloudMembership.status!=='active'||!navigator.onLine){renderCloudSyncStatus();return false;}
    const workspaceId=cloudMembership.workspace_id,userId=CloudRegistro.currentUserId(),revision=localSyncRevision;
    const current=()=>cloudMembership?.workspace_id===workspaceId&&CloudRegistro.currentUserId()===userId;
    cloudSyncRunning=true;cloudSyncError='';renderCloudSyncStatus();
    cloudSyncFlight=(async()=>{
      try{
        if(!workspaceHasPendingSync(workspaceId)){
          const remote=await CloudRegistro.loadWorkspaceForMembership(cloudMembership,false);
          if(!current()||localSyncRevision!==revision)return false;
          await applyRemoteArchive(remote,false,revision);cloudPhotoMetadataWorkspace='';await loadCloudPhotoMetadata();renderPhotos();
          if(showSuccess)notify('Archivio aggiornato dal gruppo.');
          return true;
        }
        const photosChanged=await CloudRegistro.syncWorkspace(workspaceId,cloudMembership,db);
        if(!current())return false;
        if(!await saveDb(false))throw Error('Salvataggio locale delle versioni non riuscito.');
        if(photosChanged){cloudPhotoMetadataWorkspace='';await loadCloudPhotoMetadata();renderPhotos();}
        rememberWorkspaceStamp(workspaceId,CloudRegistro.currentWorkspaceDocumentUpdatedAt());setWorkspaceReady(workspaceId);if(localSyncRevision===revision)setWorkspacePendingSync(false,workspaceId);
        markCloudSyncTime(workspaceId);
        if(showSuccess)notify('Archivio sincronizzato.');
        return true;
      }catch(error){
        if(current()){cloudSyncError=error.message;if(error.reportConflict)showReportConflict(error.reportConflict);}
        console.error('Sincronizzazione cloud non riuscita',error);
        notify(`Dati conservati sul dispositivo. Sync non riuscita: ${error.message}`);
        return false;
      }
    })();
    try{return await cloudSyncFlight;}
    finally{
      cloudSyncFlight=null;cloudSyncRunning=false;renderCloudSyncStatus();
      if(current()&&localSyncRevision!==revision&&workspaceHasPendingSync(workspaceId)){
        clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncCloudNow(false),800);
      }
    }
  }
  function cloudArchiveSummary(remote){
    const localPhotos=db.clienti.reduce((total,c)=>total+(c.fotoData?.length||0)+c.cantieri.reduce((n,s)=>n+(s.fotoData?.length||0),0),0);
    $('cloud-choice-summary').textContent=`Su questo dispositivo: ${db.clienti.length} clienti, ${db.rapportini.length} rapportini e ${localPhotos} foto. Nel gruppo: ${(remote.document?.clienti||[]).length} clienti e ${(remote.reports||[]).length} rapportini visibili.`;
  }
  async function applyRemoteArchive(remote,showSuccess=true,expectedRevision=null){
    const current=cloudMembership,user=CloudRegistro.currentUserId();await saveCloudSnapshot();
    if(current!==cloudMembership||user!==CloudRegistro.currentUserId())throw Error('Account cambiato durante la sincronizzazione.');
    if(expectedRevision!==null&&localSyncRevision!==expectedRevision)throw Error('Sono presenti nuove modifiche locali da inviare.');
    const localPhotos=current?.status==='suspended'?db.clienti:keepLocalPhotos(remote.document?.clienti||[]);
    db=normalizeDb({nomeOperaio:remote.settings?.display_name||db.nomeOperaio,orePredefiniteRapportino:Number(remote.settings?.default_report_hours)||8.5,tariffaStraordinarioEuroOra:Number(remote.settings?.overtime_rate_eur)||0,clienti:localPhotos,rapportini:mapCloudReports(remote.reports||[]),listaSpesa:db.listaSpesa,quadriSalvati:Array.isArray(remote.document?.quadriSalvati)?remote.document.quadriSalvati:db.quadriSalvati});
    if(!await saveDb(false)){throw Error('Non sono riuscito a salvare i dati scaricati sul dispositivo.');}
    if(current!==cloudMembership||user!==CloudRegistro.currentUserId())throw Error('Account cambiato durante la sincronizzazione.');
    if(current?.workspace_id){rememberWorkspaceStamp(current.workspace_id,remote.documentUpdatedAt);setWorkspaceReady(current.workspace_id);if(expectedRevision===null||localSyncRevision===expectedRevision)setWorkspacePendingSync(false,current.workspace_id);markCloudSyncTime(current.workspace_id);}
    setAccountPermissions(current);$('cloud-choice').hidden=true;if(expectedRevision===null||!document.querySelector('#screen-entry.active')){hours=remainingHoursForDate();updateHours();}renderAll();if(showSuccess)notify('Archivio del gruppo caricato. Le foto locali restano disponibili; quelle condivise si aprono dalla galleria.');
  }
  async function uploadLocalArchive(){
    await saveCloudSnapshot();setWorkspacePendingSync(true);if(await syncCloudNow(true)){$('cloud-choice').hidden=true;setAccountPermissions(cloudMembership);}else $('cloud-choice').hidden=false;
  }
  async function openCloudForAccount(membership){
    await loadWorkspaceLocal(membership.workspace_id);
    setAccountPermissions(membership);
    if(membership.status==='active')readCloudSnapshot().then(snapshot=>{$('account-restore').hidden=!snapshot;});
    if(membership.status==='invited'){throw Error('Invito non ancora attivo. Completa la verifica dell’email e accedi di nuovo.');}
    CloudRegistro.acceptWorkspaceDocumentStamp(localStorage.getItem(workspaceStampKey(membership.workspace_id))||null);
    const remote=await CloudRegistro.loadWorkspaceForMembership(membership,false);pendingRemoteArchive=remote;
    if(membership.status==='suspended'){await applyRemoteArchive(remote);return;}
    const remoteCount=(remote.document?.clienti?.length||0)+(remote.reports?.length||0),localCount=db.clienti.length+db.rapportini.length;
    if(workspaceIsReady(membership.workspace_id)){
      if(!workspaceHasPendingSync(membership.workspace_id)){await applyRemoteArchive(remote,false);return;}
      // Preserve the local queue and its original report/document versions across restart.
      $('cloud-choice').hidden=true;renderCloudSyncStatus();if(navigator.onLine)await syncCloudNow(false);return;
    }
    if(remoteCount===0&&localCount===0){await saveCloudSnapshot();setWorkspacePendingSync(true,membership.workspace_id);await syncCloudNow(false);setAccountPermissions(membership);return;}
    cloudArchiveSummary(remote);$('cloud-choice').hidden=false;
  }
  async function chooseWorkspace(membership){
    try{$('company-picker-modal').hidden=true;$('auth-screen').hidden=false;$('auth-form').hidden=true;$('invite-form').hidden=true;$('auth-error').textContent='Apro l’archivio separato dell’azienda…';await openCloudForAccount(membership);$('auth-screen').hidden=true;document.body.classList.remove('platform-only');}
    catch(error){$('auth-screen').hidden=false;$('auth-form').hidden=false;$('invite-form').hidden=true;$('auth-error').textContent=error.message;}
  }
  function showWorkspacePicker(list){
    $('auth-screen').hidden=true;
    const root=$('company-picker-list');root.replaceChildren();
    const hasLocal=Boolean(db.clienti.length||db.rapportini.length||db.listaSpesa.length);
    $('company-picker-hint').textContent=`Ogni azienda apre il proprio archivio separato.${!localStorage.getItem('registro_ore_test_local_claimed')&&hasLocal?' L’archivio locale già presente verrà associato solo alla prima azienda che scegli; seleziona quella corretta.':''}`;
    for(const membership of list){const button=el('button','button secondary wide',`${membership.workspace?.name||membership.display_name||'Azienda'} · ${membership.status==='active'?'Attiva':membership.status==='invited'?'Invito in attesa':'Sospesa'}`);button.type='button';button.disabled=membership.status==='invited';button.onclick=()=>chooseWorkspace(membership);root.append(button);}
    $('company-picker-modal').hidden=false;
  }
  async function restoreCloudSnapshot(){
    const saved=await readCloudSnapshot();if(!saved){notify('Non c’è una copia pre-cloud disponibile.');return;}
    if(!confirm(`Ripristinare la copia locale? Contiene ${saved.clienti.length} clienti e ${saved.rapportini.length} rapportini.`))return;
    db=normalizeDb(saved);await saveDb(false);hours=remainingHoursForDate();updateHours();renderAll();notify('Copia locale ripristinata. Il gruppo non è stato modificato.');
  }
  const memberPermissionLabels=[
    ['is_admin','Amministratore',false],['is_titular','Titolare: vede i rapportini del gruppo',false],['can_manage_members','Gestisce gli accessi',false],
    ['can_view_clients','Visualizza clienti e cantieri',true],['can_edit_clients','Modifica clienti e cantieri',false],['can_delete_clients','Elimina clienti',false],['can_check_site_work','Aggiorna spunte cantiere',false],['can_manage_site_work','Gestisci tabella lavori',false],
    ['can_view_photos','Visualizza foto condivise',false],['can_add_photos','Aggiunge e gestisce le proprie foto',false],['can_manage_photos','Gestisce tutte le foto',false],
    ['can_write_reports','Inserisce e modifica i propri rapportini',true],['can_view_team_reports','Visualizza i rapportini del gruppo',false],['can_use_utilities','Usa le utility',true]
  ];
  function addPermissionInputs(container,values={},canAssignRoles=true){
    container.replaceChildren();
    for(const [key,label,defaultValue] of memberPermissionLabels){
      const wrap=el('label','permission-option'),input=el('input');input.type='checkbox';input.dataset.permission=key;input.checked=values[key]===undefined?defaultValue:Boolean(values[key]);
      if(!canAssignRoles&&['is_admin','is_titular','can_manage_members'].includes(key))input.disabled=true;
      wrap.append(input,el('span','',label));container.append(wrap);
    }
  }
  function permissionValues(container){const result={};container.querySelectorAll('input[data-permission]').forEach(input=>result[input.dataset.permission]=input.checked);return result;}
  async function loadMemberList(){
    const root=$('member-list');root.replaceChildren(el('p','hint','Caricamento account…'));$('member-error').textContent='';
    try{
      const workspaceId=memberManageWorkspaceId||cloudMembership?.workspace_id;if(!workspaceId)throw Error('Seleziona un’azienda da gestire.');
      const result=await CloudRegistro.listMembers(workspaceId),members=result.members||[];root.replaceChildren();
      if(!members.length)root.append(el('p','hint','Nessun account nel gruppo.'));
      const canAssignRoles=platformMaster||Boolean(cloudMembership?.is_admin||cloudMembership?.is_titular);
      for(const member of members){
        const details=el('details','member-card'),summary=el('summary','member-summary',`${member.display_name||member.email||'Utente'} · ${member.status==='active'?'attivo':member.status==='invited'?'invitato':'sospeso'}`);details.append(summary);
        const meta=el('p','hint',member.email||'Email non disponibile');details.append(meta);
        if(member.status==='invited'){details.append(el('p','hint','Invito in attesa. Per reinviarlo, inserisci di nuovo la stessa email nel modulo qui sotto.'));root.append(details);continue;}
        const isSelf=member.user_id===CloudRegistro.currentUserId(),permissions=el('div','permission-grid');
        addPermissionInputs(permissions,member,canAssignRoles);if(isSelf)permissions.querySelectorAll('input').forEach(input=>input.disabled=true);
        const statusLabel=el('label','field-label','Stato account'),status=el('select');
        for(const [value,label] of [['active','Attivo'],['suspended','Sospeso · sola lettura']]){const option=el('option','',label);option.value=value;status.append(option);}status.value=member.status;
        const save=el('button','button primary wide','Salva permessi');save.type='button';save.disabled=isSelf;
        if(isSelf)details.append(el('p','hint','Il tuo account non può essere modificato da questa schermata.'));
        save.onclick=async()=>{save.disabled=true;try{await CloudRegistro.updateMember(workspaceId,member.id,{status:status.value,permissions:permissionValues(permissions)});notify('Permessi account aggiornati.');await loadMemberList();}catch(error){$('member-error').textContent=error.message;}finally{save.disabled=isSelf;}};
        details.append(permissions,statusLabel,status,save);root.append(details);
      }
    }catch(error){root.replaceChildren();$('member-error').textContent=error.message;}
  }
  async function openMemberManager(workspaceId=cloudMembership?.workspace_id){
    memberManageWorkspaceId=workspaceId||'';
    const workspace=accountMemberships.find(item=>item.workspace_id===memberManageWorkspaceId)?.workspace?.name||platformWorkspaceRows.find(item=>item.id===memberManageWorkspaceId)?.name||'';
    $('member-modal-title').textContent=workspace?('Accessi · '+workspace):'Accessi azienda';
    $('member-modal').hidden=false;
    addPermissionInputs($('invite-permissions'),{},platformMaster||Boolean(cloudMembership?.is_admin||cloudMembership?.is_titular));
    await loadMemberList();
  }
  async function loadWorkspaceList(){
    const root=$('platform-workspaces-list');root.replaceChildren(el('p','hint','Caricamento aziende…'));$('platform-error').textContent='';
    try{platformWorkspaceRows=await CloudRegistro.listWorkspaces();root.replaceChildren();if(!platformWorkspaceRows.length){root.append(el('p','hint','Non ci sono ancora aziende.'));return;}
      for(const workspace of platformWorkspaceRows){const card=el('article','member-card'),head=el('div','row-between'),name=el('strong','',workspace.name),counts=el('p','hint',`${workspace.members} account · ${workspace.active} attivi · ${workspace.invited} inviti · ${workspace.suspended} sospesi`),manage=el('button','button secondary wide','Gestisci accessi');manage.type='button';manage.dataset.workspaceId=workspace.id;head.append(name);card.append(head,counts,manage);root.append(card);}
    }catch(error){root.replaceChildren();$('platform-error').textContent=error.message;}
  }
  async function openPlatformWorkspaces(){
    if(!platformMaster){notify('Questa funzione è riservata al master.');return;}
    $('platform-workspaces-modal').hidden=false;
    await loadWorkspaceList();
  }
  async function createCompany(event){
    event.preventDefault();const name=$('workspace-name').value.trim();if(name.length<2||name.length>160){$('platform-error').textContent='Il nome deve contenere da 2 a 160 caratteri.';return;}
    const submit=$('workspace-create-form').querySelector('button[type="submit"]');submit.disabled=true;$('platform-error').textContent='Creazione azienda…';
    try{await CloudRegistro.createWorkspace(name);$('workspace-create-form').reset();$('platform-error').textContent='Azienda creata. Ora puoi invitare il titolare e assegnargli i ruoli.';await loadWorkspaceList();}
    catch(error){$('platform-error').textContent=error.message;}
    finally{submit.disabled=false;}
  }
  async function enterSignedInAccount(){
    accountMemberships=await CloudRegistro.memberships();platformMaster=await CloudRegistro.isPlatformMaster();
    $('auth-workspaces').hidden=!platformMaster;
    if(accountMemberships.length){const key=activeWorkspaceStorageKey(),saved=key?localStorage.getItem(key):null,selected=accountMemberships.find(item=>item.workspace_id===saved);if(selected)await chooseWorkspace(selected);else if(accountMemberships.length===1)await chooseWorkspace(accountMemberships[0]);else showWorkspacePicker(accountMemberships);return;}
    if(platformMaster){document.body.classList.add('platform-only');$('auth-screen').hidden=true;$('account-bar').hidden=true;await openPlatformWorkspaces();return;}
    throw Error('Account autenticato ma non ancora associato a un’azienda. Chiedi al master di completare l’invito.');
  }
  async function connectPhotoWorker(){try{CloudRegistro.configureWorker($('photo-worker-url').value);$('photo-worker-error').textContent='Collegamento salvato su questo dispositivo. Premi Sincronizza per caricare le foto locali autorizzate.';cloudPhotoMetadataWorkspace='';await loadCloudPhotoMetadata();renderPhotos();notify('Collegamento foto salvato.');}catch(error){$('photo-worker-error').textContent=error.message;}}
  async function submitMemberInvite(event){
    event.preventDefault();const button=$('member-invite-submit');button.disabled=true;$('member-error').textContent='Invio invito…';
    try{
      if(!memberManageWorkspaceId)throw Error('Seleziona un’azienda da gestire.');
      const result=await CloudRegistro.inviteMember(memberManageWorkspaceId,{
        email:$('member-email').value.trim(),
        displayName:$('member-name').value.trim(),
        permissions:permissionValues($('invite-permissions'))
      });
      $('member-invite-form').reset();
      addPermissionInputs($('invite-permissions'),{},platformMaster||Boolean(cloudMembership?.is_admin||cloudMembership?.is_titular));
      await loadMemberList();
      $('member-error').textContent=result.mode==='existing_user_linked'
        ?'Account esistente collegato al gruppo. Il collega può già accedere.'
        :'Invito inviato. Il collega riceverà un’email con il link di attivazione.';
    }
    catch(error){$('member-error').textContent=error.message;}
    finally{button.disabled=false;}
  }
  async function showAccountLogin(message='',restore=true){
    $('cloud-sync-status').hidden=true;
    $('auth-screen').hidden=false;$('auth-form').hidden=false;$('invite-form').hidden=true;$('auth-error').classList.remove('auth-success');$('auth-error').textContent=message;$('account-bar').hidden=true;
    if(!restore)return;
    const session=await CloudRegistro.restoreSession();
    if(session){try{await enterSignedInAccount();}catch(error){$('auth-error').textContent=error.message;}}
  }
  function showInviteSetup(email,type='invite'){
    const recovery=type==='recovery';$('auth-screen').hidden=false;$('auth-form').hidden=true;$('invite-form').hidden=false;$('invite-form').dataset.mode=recovery?'recovery':'invite';$('invite-form').querySelector('.eyebrow').textContent=recovery?'RECUPERO PASSWORD':'INVITO AL GRUPPO';$('invite-form').querySelector('h1').textContent=recovery?'Reimposta la password':'Imposta la password';$('invite-email').textContent=email?(recovery?`Account: ${email}`:`Account invitato: ${email}`):'Completa l’attivazione del tuo account.';$('invite-submit').textContent=recovery?'Salva nuova password':'Attiva account';$('invite-error').textContent='';
  }
  async function requestAccountPasswordReset(){
    const email=$('auth-email'),button=$('auth-forgot'),message=$('auth-error');if(!email.checkValidity()){email.reportValidity();return;}
    button.disabled=true;message.classList.remove('auth-success');message.textContent='Invio richiesta…';
    try{const redirect=new URL('./',location.href).href;await CloudRegistro.requestPasswordReset(email.value,redirect);message.classList.add('auth-success');message.textContent='Se l’indirizzo è associato a un account, riceverai un’email con il link per scegliere una nuova password.';}
    catch(error){message.textContent=error.message;}
    finally{button.disabled=false;}
  }
  async function savePreImportSnapshot(){const key=preImportSnapshotKey(),tx=dbHandle.transaction(STORE,'readwrite');tx.objectStore(STORE).put(db,key);await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
  async function readPreImportSnapshot(){const key=preImportSnapshotKey();return new Promise((resolve,reject)=>{const tx=dbHandle.transaction(STORE,'readonly'),request=tx.objectStore(STORE).get(key);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);});}
  async function clearPreImportSnapshot(){const key=preImportSnapshotKey(),tx=dbHandle.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(key);await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
  function normalizeNeutral(value){const side=String(value??'').toLocaleLowerCase('it');return side==='left'||side==='sinistra'?'left':side==='right'||side==='destra'?'right':'na';}
  function normalizeDevice(part){const raw=String(part?.tipologia||'altro'),key=raw.toLocaleLowerCase('it'),type=deviceAliases[key]||(key.startsWith('selettore a camme 0-1-2')?'selettore-012':key.startsWith('relè')||key.startsWith('rele')?'rele':raw),current=part?.correnteNominaleA==null?null:Number(part.correnteNominaleA),sensitivity=part?.sensibilitaDifferenzialeMa==null?null:Number(part.sensibilitaDifferenzialeMa);return {id:String(part?.id||uid('comp')),tipologia:type,descrizione:String(part?.descrizione||''),quantita:Math.max(1,Number(part?.quantita)||1),categoria:String(part?.categoria||deviceCategories[type]||'Personalizzato'),poli:Math.min(8,Math.max(1,Number(part?.poli)||1)),moduli:Math.min(60,Math.max(1,Number(part?.moduli)||1)),spazioPrimaModuli:Math.min(2,Math.max(0,Math.trunc(Number(part?.spazioPrimaModuli)||0))),nuovaGuidaPrima:Boolean(part?.nuovaGuidaPrima),latoNeutro:normalizeNeutral(part?.latoNeutro??part?.neutroLato),personalizzato:Boolean(part?.personalizzato),sigla:String(part?.sigla||''),circuito:String(part?.circuito||''),correnteNominaleA:Number.isFinite(current)?current:null,curva:String(part?.curva||''),tipoDifferenziale:String(part?.tipoDifferenziale||''),sensibilitaDifferenzialeMa:Number.isInteger(sensitivity)?sensitivity:null,ingressi:Math.min(8,Math.max(0,Number(part?.ingressi)||0)),uscite:Math.min(16,Math.max(0,Number(part?.uscite)||0)),configurazioneContatti:String(part?.configurazioneContatti||'')};}
  function normalizeDb(value){
    if(!value||typeof value!=='object'||!Array.isArray(value.clienti)||!Array.isArray(value.rapportini))throw Error('Formato archivio non valido');
    return {
      nomeOperaio:typeof value.nomeOperaio==='string'?value.nomeOperaio:'Operaio Non Specificato',
      orePredefiniteRapportino:Number.isFinite(Number(value.orePredefiniteRapportino))?Number(value.orePredefiniteRapportino):8.5,
      tariffaStraordinarioEuroOra:Number.isFinite(Number(value.tariffaStraordinarioEuroOra))?Number(value.tariffaStraordinarioEuroOra):0,
      listaSpesa:Array.isArray(value.listaSpesa)?value.listaSpesa.map(item=>({id:String(item?.id||uid('mat')),codice:String(item?.codice||''),nome:String(item?.nome||''),categoria:String(item?.categoria||'Altro'),unita:String(item?.unita||'pz'),quantita:Number.isFinite(Number(item?.quantita))&&Number(item?.quantita)>0?Number(item.quantita):1,note:String(item?.note||''),completato:Boolean(item?.completato),colore:String(item?.colore||''),marca:String(item?.marca||''),serie:String(item?.serie||'')})):[],
      quadriSalvati:Array.isArray(value.quadriSalvati)?value.quadriSalvati.map(board=>({id:String(board?.id||uid('pan')),nome:String(board?.nome||'Quadro'),note:String(board?.note||''),moduliPerFila:Math.min(200,Math.max(1,Number(board?.moduliPerFila)||18)),numeroFile:Math.min(24,Math.max(1,Number(board?.numeroFile)||1)),componenti:Array.isArray(board?.componenti)?board.componenti.map(normalizeDevice):[],collegamenti:Array.isArray(board?.collegamenti)?board.collegamenti.map(link=>({id:String(link?.id||uid('wire')),daComponenteId:String(link?.daComponenteId||''),daMorsetto:String(link?.daMorsetto||'L'),aComponenteId:String(link?.aComponenteId||''),aMorsetto:String(link?.aMorsetto||'L'),conduttore:String(link?.conduttore||'Fase'),colore:String(link?.colore||'#c62828')})):[]})):[],
      clienti:value.clienti.map(c=>({
        id:String(c.id||uid('cl')),
        nome:String(c.nome||''),
        archiviato:c.archiviato===true,
        fotoPaths:[],
        fotoData:Array.isArray(c.fotoData)?c.fotoData:[],
        fotoCloudIds:Array.isArray(c.fotoCloudIds)?c.fotoCloudIds:[],
        cantieri:Array.isArray(c.cantieri)?c.cantieri.map(s=>({
          id:String(s.id||uid('ca')),
          nome:String(s.nome||''),
          stato:s.stato==='CHIUSO'?'CHIUSO':'ATTIVO',
          interni:Array.isArray(s.interni)?s.interni.map(r=>({id:String(r.id||uid('in')),codice:String(r.codice||'')})):[],
          fotoPaths:[],
          quadroElettrico:Array.isArray(s.quadroElettrico)?s.quadroElettrico.map(normalizeDevice):[],
          quadroNome:String(s.quadroNome||''),
          quadroNote:String(s.quadroNote||''),
          quadroModuliPerFila:Math.min(200,Math.max(1,Number(s.quadroModuliPerFila)||18)),quadroNumeroFile:Math.min(24,Math.max(1,Number(s.quadroNumeroFile)||1)),
          quadroCollegamenti:Array.isArray(s.quadroCollegamenti)?s.quadroCollegamenti.map(link=>({id:String(link?.id||uid('wire')),daComponenteId:String(link?.daComponenteId||''),daMorsetto:String(link?.daMorsetto||'L'),aComponenteId:String(link?.aComponenteId||''),aMorsetto:String(link?.aMorsetto||'L'),conduttore:String(link?.conduttore||'Fase'),colore:String(link?.colore||'#c62828')})):[],
          fotoData:Array.isArray(s.fotoData)?s.fotoData:[],
          fotoCloudIds:Array.isArray(s.fotoCloudIds)?s.fotoCloudIds:[]
        })):[]
      })),
      rapportini:value.rapportini.map(r=>({
        ...r,
        id:String(r.id||uid('rap')),
        data:String(r.data||''),
        clienteId:String(r.clienteId||'ASSENTE'),
        clienteNome:String(r.clienteNome||'Non Specificato'),
        cantiereId:r.cantiereId==null?null:String(r.cantiereId),
        cantiereNome:r.cantiereNome==null?null:String(r.cantiereNome),
        internoId:r.internoId==null?null:String(r.internoId),
        internoCodice:r.internoCodice==null?null:String(r.internoCodice),
        tipologia:TYPES.includes(r.tipologia)?r.tipologia:'LAVORO',
        ore:Number(r.ore)||0,
        note:String(r.note||''),
        speseAnticipate:Number(r.speseAnticipate)||0
      }))
    };
  }
  function validDb(value){
    try{
      if(!value||typeof value!=='object'||!Array.isArray(value.clienti)||!Array.isArray(value.rapportini)||value.clienti.length>10000||value.rapportini.length>100000||(value.listaSpesa!==undefined&&!Array.isArray(value.listaSpesa))||(value.listaSpesa?.length||0)>5000)return false;
      for(const item of value.listaSpesa||[]){if(!item||typeof item!=='object'||(item.id!==undefined&&typeof item.id!=='string')||typeof item.nome!=='string'||item.nome.trim().length<1||item.nome.length>300||String(item.codice||'').length>100||String(item.categoria||'').length>100||String(item.unita||'').length>30||!Number.isFinite(Number(item.quantita??1))||Number(item.quantita??1)<0||Number(item.quantita??1)>1000000||String(item.note||'').length>1000||['colore','marca','serie'].some(key=>item[key]!==undefined&&(typeof item[key]!=='string'||item[key].length>100)))return false;}
      if(value.quadriSalvati!==undefined&&(!Array.isArray(value.quadriSalvati)||value.quadriSalvati.length>1000))return false;
      if(value.orePredefiniteRapportino!==undefined&&(!Number.isFinite(Number(value.orePredefiniteRapportino))||Number(value.orePredefiniteRapportino)<.5||Number(value.orePredefiniteRapportino)>24))return false;
      if(value.tariffaStraordinarioEuroOra!==undefined&&(!Number.isFinite(Number(value.tariffaStraordinarioEuroOra))||Number(value.tariffaStraordinarioEuroOra)<0||Number(value.tariffaStraordinarioEuroOra)>100000))return false;
      const ids=new Set();const idOk=id=>typeof id==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(id);
      for(const board of value.quadriSalvati||[]){if(!board||typeof board!=='object'||!idOk(board.id)||typeof board.nome!=='string'||board.nome.length>120||String(board.note||'').length>2000||!Number.isInteger(board.moduliPerFila??18)||(board.moduliPerFila??18)<1||(board.moduliPerFila??18)>200||!Number.isInteger(board.numeroFile??1)||(board.numeroFile??1)<1||(board.numeroFile??1)>24||!Array.isArray(board.componenti||[])||!Array.isArray(board.collegamenti||[]))return false;}
      const photosValid=photos=>Array.isArray(photos||[])&&(photos||[]).length<=200&&(photos||[]).every(photo=>typeof photo==='string'&&photo.length<=2800200&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(photo));
      for(const c of value.clienti){if(!idOk(c.id)||ids.has(c.id)||typeof c.nome!=='string'||c.nome.length>500||(c.cantieri!==undefined&&!Array.isArray(c.cantieri))||!photosValid(c.fotoData))return false;ids.add(c.id);for(const s of c.cantieri||[]){if(!idOk(s.id)||typeof s.nome!=='string'||s.nome.length>500)return false;if(s.stato!==undefined&&!['ATTIVO','CHIUSO'].includes(s.stato))return false;if(s.interni!==undefined&&!Array.isArray(s.interni))return false;if(s.quadroNome!==undefined&&(typeof s.quadroNome!=='string'||s.quadroNome.length>120))return false;if(s.quadroNote!==undefined&&(typeof s.quadroNote!=='string'||s.quadroNote.length>2000))return false;if(s.quadroModuliPerFila!==undefined&&(!Number.isInteger(s.quadroModuliPerFila)||s.quadroModuliPerFila<1||s.quadroModuliPerFila>200))return false;if(s.quadroNumeroFile!==undefined&&(!Number.isInteger(s.quadroNumeroFile)||s.quadroNumeroFile<1||s.quadroNumeroFile>24))return false;for(const r of s.interni||[]){if(!idOk(r.id)||typeof r.codice!=='string'||r.codice.length>300)return false;}if(!Array.isArray(s.quadroElettrico||[]))return false;const componentIds=new Set();for(const part of s.quadroElettrico||[]){const quantita=part.quantita??1;if(!idOk(part.id)||componentIds.has(part.id)||typeof part.tipologia!=='string'||part.tipologia.length>100||typeof part.descrizione!=='string'||part.descrizione.length>500||!Number.isInteger(quantita)||quantita<1||quantita>10000)return false;componentIds.add(part.id);if(part.poli!==undefined&&(!Number.isInteger(part.poli)||part.poli<1||part.poli>8))return false;if(part.moduli!==undefined&&(!Number.isInteger(part.moduli)||part.moduli<1||part.moduli>60))return false;if(part.ingressi!==undefined&&(!Number.isInteger(part.ingressi)||part.ingressi<0||part.ingressi>8))return false;if(part.uscite!==undefined&&(!Number.isInteger(part.uscite)||part.uscite<0||part.uscite>16))return false;if(part.configurazioneContatti!==undefined&&(typeof part.configurazioneContatti!=='string'||part.configurazioneContatti.length>40))return false;if(part.spazioPrimaModuli!==undefined&&(!Number.isInteger(part.spazioPrimaModuli)||part.spazioPrimaModuli<0||part.spazioPrimaModuli>2))return false;if(part.nuovaGuidaPrima!==undefined&&typeof part.nuovaGuidaPrima!=='boolean')return false;if(part.latoNeutro!==undefined&&!['na','left','right'].includes(part.latoNeutro))return false;if(part.neutroLato!==undefined&&!['','SINISTRA','DESTRA'].includes(part.neutroLato))return false;if(part.sigla!==undefined&&(typeof part.sigla!=='string'||part.sigla.length>30))return false;if(part.circuito!==undefined&&(typeof part.circuito!=='string'||part.circuito.length>160))return false;if(part.curva!==undefined&&(typeof part.curva!=='string'||part.curva.length>20))return false;if(part.tipoDifferenziale!==undefined&&(typeof part.tipoDifferenziale!=='string'||part.tipoDifferenziale.length>30))return false;if(part.correnteNominaleA!==undefined&&part.correnteNominaleA!==null&&(!Number.isFinite(Number(part.correnteNominaleA))||Number(part.correnteNominaleA)<0||Number(part.correnteNominaleA)>10000))return false;if(part.sensibilitaDifferenzialeMa!==undefined&&part.sensibilitaDifferenzialeMa!==null&&(!Number.isInteger(part.sensibilitaDifferenzialeMa)||part.sensibilitaDifferenzialeMa<0||part.sensibilitaDifferenzialeMa>10000))return false;}if(!Array.isArray(s.quadroCollegamenti||[])||(s.quadroCollegamenti||[]).length>10000)return false;for(const link of s.quadroCollegamenti||[]){if(!idOk(link.id)||!componentIds.has(link.daComponenteId)||!componentIds.has(link.aComponenteId)||link.daComponenteId===link.aComponenteId||String(link.daMorsetto||'').length>30||String(link.aMorsetto||'').length>30||String(link.conduttore||'').length>50||!/^#[0-9a-f]{6}$/i.test(String(link.colore||'')))return false;}if(!photosValid(s.fotoData))return false;}}
      for(const r of value.rapportini){const dateOk=/^(\d{2}\/\d{2}\/\d{4}|\d{4}-\d{2}-\d{2})$/.test(r.data);if(!idOk(r.id)||!dateOk||!TYPES.includes(r.tipologia)||!Number.isFinite(Number(r.ore))||Number(r.ore)<0||Number(r.ore)>24||!Number.isFinite(Number(r.speseAnticipate||0))||Number(r.speseAnticipate||0)<0||String(r.note||'').length>5000)return false;}
      return true;
    }catch(_){return false;}
  }
  function decodeBase64Photo(base64){
    if(typeof base64!=='string'||!base64||!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)||base64.length%4!==0)return null;
    try{return atob(base64);}catch(_){return null;}
  }
  function portableBackupToDb(value){
    if(!value||typeof value!=='object'||value.formato!==BACKUP_FORMAT||!Number.isInteger(value.versione)||value.versione<1||value.versione>BACKUP_VERSION||!validDb(value.database)||!Array.isArray(value.foto)||value.foto.length>MAX_BACKUP_PHOTOS)return null;
    const candidate=normalizeDb(value.database),sites=new Map(),customers=new Map();
    for(const customer of candidate.clienti){customer.fotoData=[];customers.set(customer.id,customer);for(const site of customer.cantieri){site.fotoData=[];sites.set(site.id,site);}}
    const perTarget=new Map();let totalBytes=0;
    for(const photo of value.foto){
      const siteTarget=typeof photo?.cantiereId==='string',customerTarget=typeof photo?.clienteId==='string';
      if(!photo||siteTarget===customerTarget||(photo.mimeType!=null&&photo.mimeType!=='image/jpeg'))return null;
      const id=siteTarget?photo.cantiereId:photo.clienteId,target=siteTarget?sites.get(id):customers.get(id);
      if(!target)return null;
      const bytes=decodeBase64Photo(photo.base64);if(!bytes||bytes.length<3||bytes.length>MAX_PHOTO_BYTES||bytes.charCodeAt(0)!==255||bytes.charCodeAt(1)!==216||bytes.charCodeAt(2)!==255)return null;
      totalBytes+=photo.base64.length;if(totalBytes>MAX_BACKUP_BYTES)return null;
      const key=`${siteTarget?'S':'C'}:${id}`,count=(perTarget.get(key)||0)+1;if(count>200)return null;perTarget.set(key,count);
      target.fotoData.push(`data:image/jpeg;base64,${photo.base64}`);
    }
    return candidate;
  }
  function legacyBackupToDb(value){
    if(!validDb(value))return null;
    const candidate=normalizeDb(value);
    for(const customer of candidate.clienti)for(const site of customer.cantieri){
      if(site.fotoData.length>200)return null;
      site.fotoData=site.fotoData.map(photo=>String(photo));
      for(const photo of site.fotoData){
        const match=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(photo);if(!match)return null;
        const bytes=decodeBase64Photo(match[2]);if(!bytes||bytes.length>MAX_PHOTO_BYTES)return null;
      }
    }
    return candidate;
  }
  const dateIso=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const dateDisplay=iso=>{const [y,m,d]=iso.split('-');return `${d}/${m}/${y}`;};
  const dateParts=value=>{const parts=value.split(/[/-]/).map(Number);return value.includes('/')?parts:[parts[2],parts[1],parts[0]];};
  function isHoliday(date){const [d,m,y]=dateParts(date);const day=new Date(y,m-1,d).getDay();if(day===0||day===6)return true;if([[1,1],[6,1],[25,4],[1,5],[2,6],[15,8],[1,11],[8,12],[25,12],[26,12]].some(([a,b])=>a===d&&b===m))return true;const easter=easterSunday(y);return (d===easter.getDate()&&m===easter.getMonth()+1)||(d===easter.getDate()+1&&m===easter.getMonth()+1)||(easter.getDate()+1>new Date(y,easter.getMonth()+1,0).getDate()&&d===1&&m===easter.getMonth()+2);}
  function easterSunday(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,n=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*n+114)/31)-1,da=((h+l-7*n+114)%31)+1;return new Date(y,mo,da);}
  function distribution(dayReports){let remaining=8;const festive=dayReports[0]?isHoliday(dayReports[0].data):false;return new Map(dayReports.map(r=>{if(r.tipologia!=='LAVORO')return[r.id,[r.ore,0]];if(festive)return[r.id,[0,r.ore]];if(remaining<=0)return[r.id,[0,r.ore]];const ordinary=Math.min(remaining,r.ore);remaining-=ordinary;return[r.id,[ordinary,r.ore-ordinary]];}));}
  function distributionAll(){
    const result=new Map(),currentUserId=CloudRegistro.currentUserId()||'local';
    const groups=groupBy(db.rapportini,report=>JSON.stringify([report.data,report.owner_user_id||currentUserId]));
    for(const rows of groups.values()){
      for(const [id,hours]of distribution(rows.map((r,index)=>({r,index})).sort((a,b)=>(Number(a.r.inseritoAlle)||0)-(Number(b.r.inseritoAlle)||0)||a.index-b.index).map(x=>x.r)))result.set(id,hours);
    }
    return result;
  }
  function groupBy(items,keyFn){const map=new Map();for(const item of items){const key=keyFn(item);if(!map.has(key))map.set(key,[]);map.get(key).push(item);}return map;}
  function renderAll(){renderSelects();renderFrequent();renderCustomers();renderBoard();renderPhotos();renderShoppingList();renderPanelSites();renderPanelBoard();renderPanelLibrary();renderPinout();refreshUndoButton();}
  function fillSelect(select,items,placeholder,selected=''){select.replaceChildren();const first=el('option','',placeholder);first.value='';select.append(first);for(const item of items){const opt=el('option','',item.nome);opt.value=item.id;select.append(opt);}select.value=items.some(i=>i.id===selected)?selected:'';}
  function renderSelects(){const oldC=$('customer-select').value,oldS=$('site-select').value,oldR=$('room-select').value;fillSelect($('customer-select'),db.clienti.filter(c=>!c.archiviato).map(c=>({id:c.id,nome:customerLabel(c)})),'Seleziona cliente *',oldC);const customer=db.clienti.find(c=>c.id===$('customer-select').value);const sites=(customer?.cantieri||[]).filter(s=>s.stato==='ATTIVO');fillSelect($('site-select'),sites,'Lavoro presso il cliente / nessun cantiere',oldS);const site=sites.find(s=>s.id===$('site-select').value);fillSelect($('room-select'),site?.interni||[],'Nessun interno',oldR);fillSelect($('filter-customer'),db.clienti,'Tutti i clienti',$('filter-customer').value);fillSelect($('photo-customer'),db.clienti,'Seleziona cliente',$('photo-customer').value);renderPhotoSites();renderAreaSites();renderPanelSites();}
  function renderAreaSites(){const c=$('area-customer'),s=$('area-site');if(!c||!s)return;const oldC=c.value,oldS=s.value;fillSelect(c,db.clienti,'Nessun cliente selezionato',oldC);const customer=db.clienti.find(x=>x.id===c.value);fillSelect(s,customer?.cantieri||[],'Nessun cantiere selezionato',oldS);}  function renderFrequent(){const root=$('frequent-sites');root.replaceChildren();const recent=db.rapportini.filter(r=>r.tipologia==='LAVORO').slice(-30).reverse();const seen=new Set();for(const r of recent){const key=`${r.clienteId}/${r.cantiereId||''}/${r.internoId||''}`;if(seen.has(key)||seen.size>=4)continue;seen.add(key);const customer=db.clienti.find(c=>c.id===r.clienteId);const site=customer?.cantieri.find(s=>s.id===r.cantiereId);if(!customer||customer.archiviato||site?.stato==='CHIUSO')continue;const b=el('button','chip',site?`${customer.nome} · ${site.nome}${r.internoCodice?' · '+r.internoCodice:''}`:`${customer.nome} · presso cliente`);b.onclick=()=>{$('customer-select').value=customer.id;renderSelects();$('site-select').value=site?.id||'';renderSelects();$('room-select').value=r.internoId||'';};root.append(b);}}
  let customerAliases = new Map();
  let aliasGroup = '';
  function aliasScope(){return cloudMembership ? CloudRegistro.currentUserId()+'/'+cloudMembership.workspace_id : '';}
  async function loadAliases(){
    const scope=aliasScope();
    if(aliasGroup!==scope){customerAliases.clear();aliasGroup=scope;}
    if(!scope||cloudMembership.status!=='active')return;
    try {
      const rows=await CloudRegistro.getAliases(cloudMembership.workspace_id);
      if(scope===aliasScope()){customerAliases=new Map(rows.map(row=>[row.customer_id,row.nickname]));renderCustomers();renderSelects();}
    } catch(error){console.warn('Nomi personali non disponibili',error.message);}
  }
  function customerLabel(c){const alias=customerAliases.get(c.id);return alias ? c.nome+' · '+alias : c.nome;}
  async function editAlias(c){
    const scope=aliasScope(),name=prompt('Come lo chiamo io (vuoto per rimuovere)',customerAliases.get(c.id)||'');
    if(name===null)return;
    if(name.trim().length>120){notify('Usa al massimo 120 caratteri.');return;}
    try{
      await CloudRegistro.setAlias(cloudMembership.workspace_id,c.id,name.trim());
      if(scope===aliasScope()){customerAliases.set(c.id,name.trim());renderCustomers();renderSelects();}
    }catch(error){notify('Nome personale non salvato. '+error.message);}
  }
  function renderCustomers(){
    const root=$('customer-list');root.replaceChildren();
    if(!db.clienti.length){root.append(el('div','empty','Ancora nessun cliente. Aggiungine uno per iniziare.'));return;}
    const archived=$('customer-status').value==='archive';
    const query=$('customer-search').value.trim().toLocaleLowerCase('it');
    const matches=db.clienti.filter(c=>Boolean(c.archiviato)===archived&&customerLabel(c).toLocaleLowerCase('it').includes(query));
    if(!matches.length)root.append(el('p','hint','Nessun cliente in questo elenco.'));
    for(const c of matches){
      const card=el('article','customer-card'),head=el('div','row-between'),name=el('strong','',customerLabel(c)),actions=el('div','row-actions');
      const customerPhotos=el('button','mini-button',`Foto cliente${c.fotoData?.length?` · ${c.fotoData.length}`:''}`);customerPhotos.onclick=()=>openPhotoManager(c.id,null);
      if(cloudMembership?.status==='active'){
        const alias=el('button','mini-button','Nome personale');alias.onclick=()=>editAlias(c);actions.append(alias);
      }
      if(puoModificareClienti()){
        const toggle=el('button','mini-button',archived?'Riattiva':'Archivia');
        toggle.onclick=()=>{
          const count=c.cantieri.filter(s=>s.stato==='ATTIVO').length;
          if(!confirm((archived?'Riattivare ':'Archiviare ')+c.nome+' per tutto il gruppo? Cantieri attivi: '+count))return;
          c.archiviato=!archived;saveDb();
        };actions.append(toggle);
      }
      if(!archived&&puoModificareClienti()){const siteBtn=el('button','mini-button','＋ Cantiere');siteBtn.onclick=()=>addSite(c.id);actions.append(siteBtn);}
      if(puoEliminareClienti()){const del=el('button','mini-button danger','Elimina');del.onclick=()=>deleteCustomer(c.id);actions.append(del);}
      if(!c.cantieri.length&&canOpenWorkGrid()){const work=el('button','mini-button','Avanzamento');work.onclick=()=>openWorkGrid(c.id,'');actions.append(work);}
      actions.prepend(customerPhotos);head.append(name,actions);card.append(head);
      if(!c.cantieri.length)card.append(el('p','hint','Nessun cantiere: puoi registrare lavori presso il cliente e aggiungere qui le foto.'));
      for(const s of c.cantieri){
        const site=el('div','site-card'),top=el('div','row-between'),siteName=el('strong','',`${s.nome}${s.stato==='CHIUSO'?' · CHIUSO':''}`),buttons=el('div','row-actions');
        if(puoModificareClienti()){if(s.stato==='ATTIVO'){const room=el('button','mini-button','＋ Interno');room.onclick=()=>addRoom(c.id,s.id);const bulk=el('button','mini-button','Genera');bulk.onclick=()=>addRooms(c.id,s.id);const close=el('button','mini-button','Chiudi');close.onclick=()=>setSiteState(c.id,s.id,'CHIUSO');buttons.append(room,bulk,close);}else{const open=el('button','mini-button','Riapri');open.onclick=()=>setSiteState(c.id,s.id,'ATTIVO');buttons.append(open);}}
        const panel=el('button','mini-button','Quadro');panel.onclick=()=>openPanel(c.id,s.id);const photo=el('button','mini-button',`Foto${s.fotoData?.length?` · ${s.fotoData.length}`:''}`);photo.onclick=()=>openPhotoManager(c.id,s.id);buttons.append(panel,photo);if(canOpenWorkGrid()){const work=el('button','mini-button','Avanzamento');work.onclick=()=>openWorkGrid(c.id,s.id);buttons.append(work);}top.append(siteName,buttons);site.append(top);
        if(s.interni.length){const rooms=el('div','room-list');for(const r of s.interni){const tag=el('span','room-tag'),label=el('span','',r.codice);tag.append(label);if(puoModificareClienti()){const remove=el('button','mini-button danger','×');remove.type='button';remove.setAttribute('aria-label',`Rimuovi ${r.codice}`);remove.title='Rimuovi interno';remove.onclick=()=>deleteRoom(c.id,s.id,r.id);tag.append(remove);}rooms.append(tag);}site.append(rooms);}
        if(s.quadroElettrico?.length){const parts=el('div','room-list');for(const part of s.quadroElettrico){const tag=el('span','room-tag',`${part.quantita}× ${part.tipologia} · ${part.descrizione}`);parts.append(tag);}site.append(parts);}card.append(site);
      }
      root.append(card);
    }
  }
  function addCustomer(){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const name=prompt('Nome cliente o azienda');if(!name?.trim())return;const key=s=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('it');
    const existing=db.clienti.find(c=>key(c.nome)===key(name));
    if(existing&&!confirm('Cliente già presente'+(existing.archiviato?' tra gli archiviati':'')+'. Creare un omonimo? Annulla per vedere il cliente esistente.')){
      $('customer-status').value=existing.archiviato?'archive':'active';$('customer-search').value=existing.nome;renderCustomers();return;
    }
    $('customer-status').value='active';$('customer-search').value='';
    db.clienti.push({id:uid('cl'),nome:name.trim(),cantieri:[]});saveDb();}
  function addSite(customerId){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const name=prompt('Nome cantiere');if(!name?.trim())return;const c=db.clienti.find(x=>x.id===customerId);if(c)c.cantieri.push({id:uid('ca'),nome:name.trim(),stato:'ATTIVO',interni:[],fotoPaths:[],quadroElettrico:[],fotoData:[]});saveDb();}
  function addRoom(customerId,siteId){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const code=prompt('Codice interno / appartamento');if(!code?.trim())return;const site=findSite(customerId,siteId);if(site)site.interni.push({id:uid('in'),codice:code.trim()});saveDb();}
  function addPanelPart(customerId,siteId){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const site=findSite(customerId,siteId);if(!site)return;const tipologia=prompt('Tipologia componente (es. differenziale, SPD)');if(!tipologia?.trim())return;const descrizione=prompt('Descrizione / modello');if(!descrizione?.trim())return;const quantita=Number(prompt('Quantità','1'));if(!Number.isInteger(quantita)||quantita<1||quantita>10000){notify('Quantità non valida.');return;}site.quadroElettrico.push({id:uid('comp'),tipologia:tipologia.trim(),descrizione:descrizione.trim(),quantita});saveDb();}
  function addRooms(customerId,siteId){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const prefix=prompt('Prefisso degli interni','App.');if(prefix===null)return;const start=Number(prompt('Da numero', '1')),end=Number(prompt('A numero','45'));if(!Number.isInteger(start)||!Number.isInteger(end)||start<1||end<start||end-start+1>5000){notify('Intervallo non valido (massimo 5.000 interni).');return;}const site=findSite(customerId,siteId);if(site)for(let n=start;n<=end;n++)site.interni.push({id:uid('in'),codice:`${prefix.trim()} ${n}`.trim()});saveDb();}
  function findSite(customerId,siteId){return db.clienti.find(c=>c.id===customerId)?.cantieri.find(s=>s.id===siteId);}
  function setSiteState(customerId,siteId,state){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const site=findSite(customerId,siteId);if(site){site.stato=state;saveDb();}}
  function deleteCustomer(id){if(!puoEliminareClienti()){notify('Non hai il permesso di eliminare clienti.');return;}if(!confirm('Rimuovere questo cliente, i suoi cantieri e interni dall’anagrafica? I rapportini già registrati resteranno nello storico.'))return;db.clienti=db.clienti.filter(c=>c.id!==id);saveDb();}
  function deleteRoom(customerId,siteId,roomId){if(!puoModificareClienti()){notify('Non hai il permesso di modificare clienti e cantieri.');return;}const site=findSite(customerId,siteId);const room=site?.interni.find(item=>item.id===roomId);if(!site||!room)return;if(!confirm(`Rimuovere ${room.codice} dall’elenco? I rapportini già registrati resteranno nello storico.`))return;site.interni=site.interni.filter(item=>item.id!==roomId);saveDb();}
  function remainingHoursForDate(iso=$('report-date').value){const dateText=dateDisplay(iso),userId=CloudRegistro.currentUserId(),used=db.rapportini.filter(report=>report.data===dateText&&report.tipologia==='LAVORO'&&(!report.owner_user_id||!userId||report.owner_user_id===userId)).reduce((sum,report)=>sum+Number(report.ore||0),0);return Math.max(0,Number(db.orePredefiniteRapportino||8.5)-used);}
  function refreshHoursFromDailyRemainder(){if(selectedType==='LAVORO'){hours=remainingHoursForDate();updateHours();}}
  function setType(type){selectedType=type;document.querySelectorAll('[data-type]').forEach(b=>b.classList.toggle('active',b.dataset.type===type));$('protocol-field').hidden=!RegistroPdf.supportsProtocol(type);$('protocol').value='';$('protocol-label').textContent=type==='MALATTIA'?'Protocollo certificato (facoltativo)':'Protocollo domanda INPS (facoltativo)';$('work-fields').hidden=type!=='LAVORO';$('expenses-field').hidden=type!=='LAVORO';if(type!=='LAVORO'){$('expenses').value='0';$('notes').value='';hours=8;}else{$('notes').value='';hours=remainingHoursForDate();}updateHours();}
  function updateHours(){ $('hours-value').textContent=Number(hours).toLocaleString('it-IT',{maximumFractionDigits:2});document.querySelectorAll('[data-hours]').forEach(b=>b.classList.toggle('active',Number(b.dataset.hours)===hours)); }
  function validReportHours(value, expense) {
    if (!Number.isFinite(value) || value < 0 || value > 24) {
      notify('Inserisci un numero di ore tra 0 e 24.');
      return false;
    }
    if (value === 0 && expense === 0) {
      notify('Inserisci le ore o una spesa anticipata per salvare il rapportino.');
      return false;
    }
    return true;
  }
  function saveReport() {
    if(cloudMembership&&(!canWriteReports||cloudMembership.status!=='active'))return;
    const date = $('report-date').value;
    if (!date) { notify('Seleziona una data valida.'); return; }

    const isWork = selectedType === 'LAVORO';
    const code=$('protocol').value.trim();if(RegistroPdf.supportsProtocol(selectedType)&&!RegistroPdf.validProtocol(code)){notify('Protocollo non valido: usa lettere, numeri e separatori.');return;}
    const client = isWork ? db.clienti.find(item => item.id === $('customer-select').value) : null;
    if (isWork && (!client || client.archiviato)) { notify('Seleziona un cliente.'); return; }
    const site = client?.cantieri.find(item => item.id === $('site-select').value);
    const room = site?.interni.find(item => item.id === $('room-select').value);
    const expense = isWork ? Number(String($('expenses').value || 0).replace(',', '.')) : 0;
    if (!Number.isFinite(expense) || expense < 0) { notify('Inserisci spese valide.'); return; }
    if (!validReportHours(hours, expense)) return;

    const dateText = dateDisplay(date);
    const author = CloudRegistro.currentUserId();
    const duplicate = db.rapportini.some(report =>
      report.data === dateText && report.tipologia === selectedType &&
      (!author || !report.owner_user_id || report.owner_user_id === author) &&
      (!isWork || ((report.ore === 0) === (hours === 0) && report.clienteId === client.id &&
        (report.cantiereId ?? null) === (site?.id ?? null) &&
        (report.internoId ?? null) === (room?.id ?? null)))
    );
    if (duplicate && !confirm('Hai già inserito una voce simile in questa data. Vuoi aggiungerne un’altra?')) return;
    db.rapportini.push({
      id: uid('rap'), inseritoAlle:Date.now(), cloudNew:true, owner_user_id:author||undefined, data: dateText, tipologia: selectedType,
      clienteId: client?.id || 'ASSENTE', clienteNome: client?.nome || 'Non Specificato',
      cantiereId: site?.id ?? null, cantiereNome: site?.nome ?? null,
      internoId: room?.id ?? null, internoCodice: room?.codice ?? null,
      ore: hours, note: RegistroPdf.composeNote(selectedType,code,$('notes').value.trim()), speseAnticipate: expense
    });
    saveDb().then(ok => {
      if (ok) {
        notify('Rapportino registrato.');
        $('notes').value = '';
        $('protocol').value = '';
        $('expenses').value = '0';
        refreshHoursFromDailyRemainder();
      }
    });
  }
  function copyLast(){const r=db.rapportini.at(-1);if(!r){notify('Non ci sono rapportini precedenti.');return;}setType(r.tipologia);hours=r.ore;updateHours();$('notes').value=RegistroPdf.manualNote(r.tipologia,r.note);$('protocol').value='';$('expenses').value=r.speseAnticipate||0;if(r.tipologia==='LAVORO'){$('customer-select').value=r.clienteId;renderSelects();$('site-select').value=r.cantiereId||'';renderSelects();$('room-select').value=r.internoId||'';}notify('Configurazione precedente copiata.');}
  function renderBoard(){const title=$('screen-title');if(title&&document.querySelector('.screen.active')?.id==='screen-board')title.textContent='Registro';$('profile-name').textContent=db.nomeOperaio;$('month-label').textContent=`${monthNames[month]} ${year}`;const ftype=$('filter-type').value,fcustomer=$('filter-customer').value,query=$('search').value.trim().toLocaleLowerCase('it');const filtered=db.rapportini.filter(r=>{const [d,m,y]=dateParts(r.data);return y===year&&m===month+1&&(ftype==='TUTTI'||r.tipologia===ftype)&&(!fcustomer||r.clienteId===fcustomer)&&(!query||[r.clienteNome,r.cantiereNome,r.internoCodice,r.note].some(x=>String(x||'').toLocaleLowerCase('it').includes(query)));});const allDist=distributionAll();let ordinary=0,overtime=0,expenses=0;for(const r of filtered){const split=allDist.get(r.id)||[r.ore,0];ordinary+=split[0];overtime+=split[1];expenses+=r.speseAnticipate||0;}const target=weekdaysElapsed(year,month)*8;$('total-ordinary').textContent=`${fmt(ordinary)} h`;$('total-overtime').textContent=`${fmt(overtime)} h`;$('overtime-value').textContent=db.tariffaStraordinarioEuroOra>0?`€ ${fmt(overtime*db.tariffaStraordinarioEuroOra)} stimati`:'';$('total-expenses').textContent=`€ ${fmt(expenses)}`;$('progress-text').textContent=`${fmt(ordinary)} / ${target} h`;$('progress-bar').style.width=`${Math.min(100,target?ordinary/target*100:0)}%`;const root=$('report-list');root.replaceChildren();if(!filtered.length){root.append(el('div','empty','Nessun rapportino per questo mese e questi filtri.'));return;}const ordered=filtered.map((r,index)=>({r,index})).sort((a,b)=>(Number(b.r.inseritoAlle)||0)-(Number(a.r.inseritoAlle)||0)||b.index-a.index).map(x=>x.r);for(const r of ordered){const date=r.data,rows=[r];const card=el('article','report-card');card.append(el('div','report-date',`GIORNATA · ${date}`));for(const r of rows){const line=el('div','report-line'),left=el('div',''),title=el('strong','',`${r.clienteNome} · ${r.cantiereNome||'Presso cliente'}${r.internoCodice?' · '+r.internoCodice:''}`),meta=el('div','report-meta',r.tipologia==='LAVORO'?`${fmt(r.ore)} h totali · ${fmt((allDist.get(r.id)||[r.ore,0])[0])} ord. + ${fmt((allDist.get(r.id)||[r.ore,0])[1])} str. · Spese €${fmt(r.speseAnticipate||0)}`:`${r.tipologia} · ${fmt(r.ore)} h`);left.append(title,meta);const code=RegistroPdf.protocol(r.tipologia,r.note),manual=RegistroPdf.manualNote(r.tipologia,r.note);if(code)left.append(el('div','report-meta','Protocollo INPS: '+code));if(manual.trim())left.append(el('div','report-meta',manual));const actions=el('div','row-actions'),edit=el('button','mini-button','Modifica'),del=el('button','mini-button danger','Elimina');edit.onclick=()=>editReport(r.id);del.onclick=()=>deleteReport(r.id);actions.append(edit,del);if(cloudMembership&&r.owner_user_id&&r.owner_user_id!==CloudRegistro.currentUserId())line.classList.add('remote-team-report');line.append(left,actions);card.append(line);}root.append(card);}}
  function fmt(n){return Number(n||0).toLocaleString('it-IT',{maximumFractionDigits:2});}
  function fmtPrecise(n,digits=3){return Number(n||0).toLocaleString('it-IT',{maximumFractionDigits:digits});}
  function weekdaysElapsed(y,m){const now=new Date(),end=new Date(y,m+1,0).getDate(),limit=y===now.getFullYear()&&m===now.getMonth()?now.getDate():new Date(y,m,1)>now?0:end;let count=0;for(let day=1;day<=limit;day++){const d=new Date(y,m,day);const iso=`${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;if(d.getDay()!==0&&d.getDay()!==6&&!isHoliday(iso))count++;}return count;}
  async function deleteReport(id){const report=db.rapportini.find(item=>item.id===id);if(!canEditReport(report)||!confirm('Eliminare questo rapportino?'))return;if(cloudMembership?.status==='active'&&(!report.owner_user_id||report.owner_user_id===CloudRegistro.currentUserId())){if(!navigator.onLine){notify('Per eliminare un rapportino sincronizzato serve la connessione.');return;}try{await CloudRegistro.deleteOwnReport(cloudMembership.workspace_id,report);}catch(error){notify(`Eliminazione cloud non riuscita: ${error.message}`);return;}}db.rapportini=db.rapportini.filter(item=>item.id!==id);saveDb();refreshHoursFromDailyRemainder();}
  function editReport(id) {
    const report = db.rapportini.find(item => item.id === id);
    if (!canEditReport(report)) return;
    const input = prompt('Ore totali', String(report.ore));
    if (input === null) return;
    const value = input.trim() ? Number(input.replace(',', '.')) : NaN;
    let code='';if(RegistroPdf.supportsProtocol(report.tipologia)){code=prompt('Protocollo INPS (facoltativo)',RegistroPdf.protocol(report.tipologia,report.note));if(code===null)return;if(!RegistroPdf.validProtocol(code)){notify('Protocollo non valido.');return;}}
    const notes = prompt('Note', RegistroPdf.manualNote(report.tipologia,report.note));
    if (notes === null) return;
    let expense = 0;
    if (report.tipologia === 'LAVORO') {
      const amount = prompt('Spese anticipate (€)', String(report.speseAnticipate || 0));
      if (amount === null) return;
      expense = Number(amount.replace(',', '.'));
      if (!Number.isFinite(expense) || expense < 0) { notify('Importo spese non valido.'); return; }
    }
    if (!validReportHours(value, expense)) return;
    Object.assign(report, {ore: value, note: RegistroPdf.composeNote(report.tipologia,code,notes), speseAnticipate: expense});
    saveDb();
    refreshHoursFromDailyRemainder();
  }
  function monthChange(delta){month+=delta;if(month<0){month=11;year--;}if(month>11){month=0;year++;}renderBoard();}
  function checkGaps(){const limit=year===new Date().getFullYear()&&month===new Date().getMonth()?new Date().getDate():new Date(year,month+1,0).getDate();const reported=new Set(db.rapportini.map(r=>{const [d,m,y]=dateParts(r.data);return `${y}-${m}-${d}`;}));const missing=[];for(let day=1;day<=limit;day++){const date=new Date(year,month,day),iso=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;if(date.getDay()!==0&&date.getDay()!==6&&!isHoliday(iso)&&!reported.has(`${year}-${month+1}-${day}`))missing.push(`${String(day).padStart(2,'0')}/${String(month+1).padStart(2,'0')}/${year}`);}alert(missing.length?`Rapportini mancanti:\n\n${missing.join('\n')}`:'Nessun giorno feriale mancante nel periodo.');}
  function csvCell(value){let text=String(value??'');if(/^[\s\uFEFF]*[=+\-@]/.test(text))text="'"+text;return `"${text.replaceAll('"','""')}"`;}
  function download(name,data,type){const blob=new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  let reportPdfUrl='',reportPdfFile=null;
  function resetReportPdf(){
    if(reportPdfUrl){const old=reportPdfUrl;setTimeout(()=>URL.revokeObjectURL(old),60000);}
    reportPdfUrl='';reportPdfFile=null;
    $('report-pdf-actions').hidden=true;$('report-pdf-open').removeAttribute('href');$('report-pdf-save').removeAttribute('href');
  }
  async function exportReportPdf(){
    const button=$('print-report');if(button.disabled)return;
    resetReportPdf();button.disabled=true;button.textContent='Creazione PDF…';
    try{
      const ftype=$('filter-type').value,fcustomer=$('filter-customer').value,search=$('search').value.trim(),query=search.toLocaleLowerCase('it');
      const filtered=db.rapportini.filter(r=>{
        const [d,m,y]=dateParts(r.data);
        return y===year&&m===month+1&&(ftype==='TUTTI'||r.tipologia===ftype)&&(!fcustomer||r.clienteId===fcustomer)&&(!query||[r.clienteNome,r.cantiereNome,r.internoCodice,r.note].some(x=>String(x||'').toLocaleLowerCase('it').includes(query)));
      }).sort((a,b)=>dateParts(a.data)[0]-dateParts(b.data)[0]);
      const allDist=distributionAll(),period=monthNames[month]+' '+year,name='Registro_'+monthNames[month]+'_'+year+'.pdf';
      const filter=[ftype!=='TUTTI'?'Tipo: '+ftype:'',fcustomer?'Cliente: '+($('filter-customer').selectedOptions[0]?.textContent||fcustomer):'',search?'Ricerca: '+search:''].filter(Boolean).join(' · ')||'Globale';
      const data={worker:db.nomeOperaio,period,filter,rows:filtered.map(r=>{
        const pair=allDist.get(r.id)||[r.ore,0];
        return {date:r.data,customer:r.clienteNome,customerId:r.clienteId,site:r.cantiereNome,siteId:r.cantiereId,room:r.internoCodice,total:r.ore,ordinary:pair[0],overtime:pair[1],expenses:r.speseAnticipate,type:r.tipologia,notes:r.note};
      })};
      const result=await window.RegistroPdf.generate(data);
      const blob=new Blob([result.bytes],{type:'application/pdf'});
      reportPdfUrl=URL.createObjectURL(blob);
      reportPdfFile=typeof File==='function'?new File([blob],name,{type:'application/pdf'}):null;
      $('report-pdf-open').href=reportPdfUrl;
      $('report-pdf-save').href=reportPdfUrl;$('report-pdf-save').download=name;
      let canShare=false;try{canShare=Boolean(reportPdfFile&&navigator.share&&navigator.canShare?.({files:[reportPdfFile]}));}catch(_){}
      $('report-pdf-share').hidden=!canShare;
      $('report-pdf-label').textContent=name+' · '+result.pageCount+(result.pageCount===1?' pagina':' pagine');
      $('report-pdf-actions').hidden=false;
      notify('PDF pronto. Aprilo, salvalo o condividilo.');
    }catch(error){resetReportPdf();notify('Impossibile creare il PDF: '+(error.message||error));}
    finally{button.disabled=false;button.textContent='Esporta PDF';}
  }
  async function shareReportPdf(){
    if(!reportPdfFile)return;
    try{await navigator.share({files:[reportPdfFile],title:reportPdfFile.name});}
    catch(error){if(error.name!=='AbortError')notify('Condivisione non riuscita. Usa Apri / Stampa o Salva PDF.');}
  }
  function exportCsv(){const allDist=distributionAll(),filtered=db.rapportini.filter(r=>{const [d,m,y]=dateParts(r.data);return y===year&&m===month+1;});const head=['DATA','CLIENTE','CANTIERE','INTERNO','ORE TOTALI','ORE ORDINARIE','ORE STRAORDINARIE','SPESE ANTICIPATE','TIPOLOGIA','NOTE'];const rows=[head.map(csvCell).join(';')];for(const r of filtered){const pair=allDist.get(r.id)||[r.ore,0];rows.push([r.data,r.clienteNome,r.cantiereNome||'',r.internoCodice||'',r.ore,pair[0],pair[1],r.speseAnticipate||0,r.tipologia,r.note].map(csvCell).join(';'));}download(`Registro_${monthNames[month]}_${year}.csv`,'\uFEFF'+rows.join('\r\n'),'text/csv;charset=utf-8');}
  function exportBackup(){
    try{
      const photos=[];let encodedBytes=0;
      const addPhoto=(dataUrl,id,isCustomer,name)=>{const match=/^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/.exec(dataUrl);if(!match)throw Error(`Una foto di ${name} non è in formato JPEG compatibile.`);const bytes=decodeBase64Photo(match[1]);if(!bytes||bytes.length<3||bytes.length>MAX_PHOTO_BYTES||bytes.charCodeAt(0)!==255||bytes.charCodeAt(1)!==216||bytes.charCodeAt(2)!==255)throw Error(`Una foto di ${name} è danneggiata o supera 2 MB.`);photos.push(isCustomer?{clienteId:id,mimeType:'image/jpeg',base64:match[1]}:{cantiereId:id,mimeType:'image/jpeg',base64:match[1]});encodedBytes+=match[1].length;if(photos.length>MAX_BACKUP_PHOTOS||encodedBytes>MAX_BACKUP_BYTES)throw Error('Il backup supera il limite previsto per le foto.');};
      for(const customer of db.clienti){for(const dataUrl of customer.fotoData||[])addPhoto(dataUrl,customer.id,true,customer.nome);for(const site of customer.cantieri)for(const dataUrl of site.fotoData||[])addPhoto(dataUrl,site.id,false,site.nome);}
      const backupDevice=part=>({...part,tipologia:deviceLabels[part.tipologia]||part.tipologia,neutroLato:part.latoNeutro==='left'?'SINISTRA':part.latoNeutro==='right'?'DESTRA':'',latoNeutro:undefined});
      const database={...db,clienti:db.clienti.map(c=>({...c,fotoPaths:[],fotoData:[],cantieri:c.cantieri.map(s=>({...s,fotoPaths:[],fotoData:[],quadroElettrico:(s.quadroElettrico||[]).map(backupDevice)}))})),quadriSalvati:(db.quadriSalvati||[]).map(board=>({...board,componenti:(board.componenti||[]).map(backupDevice)}))};
      const backup={formato:BACKUP_FORMAT,versione:BACKUP_VERSION,database,foto:photos};
      const json=JSON.stringify(backup,null,2);if(new Blob([json]).size>MAX_BACKUP_BYTES)throw Error('Il backup con le foto supera 50 MB.');
      download('registro_ore_backup.json',json,'application/json');notify(`Backup pronto: ${photos.length} foto incluse.`);
    }catch(error){console.error(error);notify(error.message||'Esportazione backup non riuscita.');}
  }
  async function refreshUndoButton(){const button=$('undo-import');if(!button||!dbHandle)return;try{button.hidden=!(await readPreImportSnapshot());}catch(_){button.hidden=true;}}
  async function undoLastImport(){try{const snapshot=await readPreImportSnapshot();if(!snapshot){notify('Non c’è una copia precedente da recuperare.');return;}const candidate=normalizeDb(snapshot),photoCount=candidate.clienti.reduce((sum,c)=>sum+(c.fotoData?.length||0)+c.cantieri.reduce((n,s)=>n+(s.fotoData?.length||0),0),0);if(!confirm(`Recuperare i dati precedenti all’ultimo ripristino? ${candidate.clienti.length} clienti, ${candidate.rapportini.length} rapportini e ${photoCount} foto.`))return;const previous=db;db=candidate;if(!await saveDb()){db=previous;renderAll();return;}await clearPreImportSnapshot();refreshUndoButton();notify('Copia precedente recuperata.');}catch(error){console.error(error);notify('Non è stato possibile recuperare la copia precedente.');}}
  async function importBackup(file){
    if(!file)return;
    if(file.size>MAX_BACKUP_BYTES){notify('Backup troppo grande (massimo 50 MB).');$('backup-file').value='';return;}
    try{
      const parsed=JSON.parse(await file.text());
      const candidate=parsed?.formato!==undefined?portableBackupToDb(parsed):legacyBackupToDb(parsed);
      if(!candidate){notify('Backup non valido: dati attuali conservati.');return;}
      const photos=candidate.clienti.reduce((sum,c)=>sum+(c.fotoData?.length||0)+c.cantieri.reduce((n,s)=>n+(s.fotoData?.length||0),0),0);
      const sites=candidate.clienti.reduce((sum,c)=>sum+c.cantieri.length,0);
      if(!confirm(`Sostituire i dati attuali con ${candidate.clienti.length} clienti, ${sites} cantieri, ${candidate.rapportini.length} rapportini e ${photos} foto? Prima sarà salvata una copia recuperabile.`))return;
      await savePreImportSnapshot();const previous=db;db=candidate;const ok=await saveDb();if(!ok){db=previous;renderAll();return;}refreshUndoButton();
      notify(`Backup ripristinato: ${photos} foto incluse.`);
    }catch(error){console.error(error);notify('File non valido: dati attuali conservati.');}
    finally{$('backup-file').value='';}
  }
  const deviceCatalog=deviceLabels;
  function canOpenWorkGrid(){
    const m=cloudMembership;
    return m?.status==='active'&&m.can_use_utilities&&(m.can_view_clients||m.can_edit_clients||m.can_delete_clients);
  }
  function openWorkGrid(customer='',site=''){
    if(!canOpenWorkGrid())return;
    const workspace=cloudMembership.workspace_id,dialog=$('work-dialog'),frame=$('work-frame');
    frame.onload=()=>{
      if(!dialog.open||!frame.contentWindow.startSiteWork)return;
      frame.contentWindow.startSiteWork(args=>{
        if(!dialog.open||!canOpenWorkGrid()||cloudMembership.workspace_id!==workspace)throw Error('Sessione cambiata.');
        return CloudRegistro.siteWork(workspace,args);
      },()=>dialog.close(),{customer,site},async (file,action)=>{
        const shared=new File([file.bytes],file.name,{type:file.mime});
        if(action==='share'&&navigator.share&&navigator.canShare?.({files:[shared]})){
          await navigator.share({files:[shared],title:'Avanzamento cantiere'});return 'Condivisione completata.';
        }
        download(file.name,file.bytes,file.mime);return 'File scaricato.';
      });
    };
    dialog.onclose=()=>{frame.onload=null;frame.removeAttribute('src');};
    dialog.showModal();frame.src='./site-work.html?v=5';
  }
  $('open-work-grid').onclick=()=>openWorkGrid();
  function showUtilityHome(){filterUtilityMenu();if($('utility-home'))$('utility-home').hidden=false;if($('utility-detail'))$('utility-detail').hidden=true;}
  function selectUtilityTab(name){$('utility-home').hidden=true;$('utility-detail').hidden=false;document.querySelectorAll('.utility-tab').forEach(b=>b.classList.toggle('active',b.dataset.utilityTab===name));document.querySelectorAll('.utility-panel').forEach(p=>p.classList.toggle('active',p.id===`utility-${name}`));}
  function openUtilityTool(name,target){selectUtilityTab(name);requestAnimationFrame(()=>{const node=$(target);if(node)node.scrollIntoView({behavior:'smooth',block:'start'});});}
  function filterUtilityMenu(){const q=$('utility-search').value.trim().toLocaleLowerCase('it');let shown=0;document.querySelectorAll('.utility-menu-group').forEach(group=>{let groupShown=0;group.querySelectorAll('.utility-menu-item').forEach(item=>{const text=`${item.textContent} ${item.dataset.search||''}`.toLocaleLowerCase('it'),match=(item.id!=='open-work-grid'||canOpenWorkGrid())&&(!q||text.includes(q));item.hidden=!match;if(match){groupShown++;shown++;}});group.hidden=groupShown===0;});$('utility-empty').hidden=shown>0;}
  const isUnipolarCable=item=>item.categoria?.toLocaleLowerCase('it')==='cavi'&&item.nome?.toLocaleLowerCase('it').includes('unipolare');
  const isCorrugatedTube=item=>item.categoria?.toLocaleLowerCase('it')==='tubi flessibili'&&item.nome?.toLocaleLowerCase('it').includes('corrugato');
  const usesBrandSeries=item=>['prese e comandi','frutti'].includes(item.categoria?.toLocaleLowerCase('it'))&&/(presa|interruttore|deviatore|invertitore|pulsante)/i.test(item.nome||'');
  function needsMaterialDetails(item){return isUnipolarCable(item)||isCorrugatedTube(item)||usesBrandSeries(item);}
  function addMaterial(material){
    const existing=db.listaSpesa.find(item=>!item.completato&&(material.codice?item.codice.toLocaleLowerCase('it')===material.codice.toLocaleLowerCase('it'):!item.codice&&item.nome.toLocaleLowerCase('it')===material.nome.toLocaleLowerCase('it')&&item.categoria.toLocaleLowerCase('it')===material.categoria.toLocaleLowerCase('it'))&&(item.colore||'').toLocaleLowerCase('it')===(material.colore||'').toLocaleLowerCase('it')&&(item.marca||'').toLocaleLowerCase('it')===(material.marca||'').toLocaleLowerCase('it')&&(item.serie||'').toLocaleLowerCase('it')===(material.serie||'').toLocaleLowerCase('it'));
    if(existing)existing.quantita=Number(existing.quantita||0)+Number(material.quantita||1);
    else db.listaSpesa.push({...material,id:uid('mat'),categoria:material.categoria||'Altro',unita:material.unita||'pz',quantita:Number(material.quantita)||1,note:material.note||'',completato:false});
    saveDb();renderShoppingList();notify('Materiale aggiunto alla lista.');
  }
  function openMaterialDetails(material,editId='',custom=false){
    pendingMaterialDraft={...material};pendingMaterialEditId=editId;pendingCustomMaterial=custom;
    const cable=isUnipolarCable(material),tube=isCorrugatedTube(material),brand=usesBrandSeries(material);
    $('material-detail-title').textContent=editId?'Modifica dettagli':'Dettagli materiale';$('material-detail-hint').textContent=material.nome;
    $('material-detail-color-field').hidden=!(cable||tube);$('material-detail-brand-fields').hidden=!brand;
    const colorSelect=$('material-detail-color');colorSelect.replaceChildren();const colors=cable?coloriCavoUnipolare:coloriTuboCorrugato;const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Scegli colore';colorSelect.append(placeholder);for(const color of colors){const option=document.createElement('option');option.value=color;option.textContent=color;colorSelect.append(option);}colorSelect.value=material.colore||'';
    $('material-detail-brand').value=material.marca||'';$('material-detail-series').value=material.serie||'';refreshMaterialBrandSuggestions();$('material-detail-modal').hidden=false;
  }
  function refreshMaterialBrandSuggestions(){
    const brands=[...new Set([...marcheMateriali,...db.listaSpesa.map(item=>item.marca).filter(Boolean)])];const brandList=$('material-brand-options');brandList.replaceChildren();for(const value of brands){const option=document.createElement('option');option.value=value;brandList.append(option);}
    const brand=$('material-detail-brand').value.toLocaleLowerCase('it'),series=[...new Set(db.listaSpesa.filter(item=>(item.marca||'').toLocaleLowerCase('it')===brand).map(item=>item.serie).filter(Boolean))],seriesList=$('material-series-options');seriesList.replaceChildren();for(const value of series){const option=document.createElement('option');option.value=value;seriesList.append(option);}
  }
  function closeMaterialDetails(){ $('material-detail-modal').hidden=true;pendingMaterialDraft=null;pendingMaterialEditId='';pendingCustomMaterial=false; }
  function saveMaterialDetails(){
    if(!pendingMaterialDraft)return;const updated={...pendingMaterialDraft,colore:$('material-detail-color').value.trim(),marca:$('material-detail-brand').value.trim(),serie:$('material-detail-series').value.trim()};
    if(pendingMaterialEditId){const item=db.listaSpesa.find(value=>value.id===pendingMaterialEditId);if(item)Object.assign(item,{colore:updated.colore,marca:updated.marca,serie:updated.serie});saveDb();renderShoppingList();notify('Dettagli aggiornati.');}
    else addMaterial(updated);
    if(pendingCustomMaterial){$('material-custom-form').reset();$('material-quantity').value='1';$('material-unit').value='pz';}
    closeMaterialDetails();
  }
  function materialSelect(label,values,current,onChange,placeholder='Seleziona'){
    const wrapper=el('label','material-option-field',label),select=document.createElement('select'),empty=document.createElement('option');empty.value='';empty.textContent=placeholder;select.append(empty);for(const value of values){const option=document.createElement('option');option.value=value;option.textContent=value;select.append(option);}select.value=current||'';select.onchange=()=>onChange(select.value);wrapper.append(select);return wrapper;
  }
  function configuredProtection(item,selection){
    const isDiff=item.protezione==='differenziale',needsDiff=item.protezione!=='magnetotermico',needsCurve=item.protezione!=='differenziale';
    if(!selection.poli||!selection.corrente||(needsCurve&&!selection.curva)||(needsDiff&&(!selection.classe||!selection.sensibilita)))return null;
    const polesCode=selection.poli.replaceAll('+','-'),amp=selection.corrente.replace(/\D/g,''),curve=selection.curva||'',type=selection.classe||'',sensitivity=(selection.sensibilita||'').replace(/\D/g,'');
    const config=isDiff?`${type}-${sensitivity}`:needsDiff?`${curve}${amp}-${type}-${sensitivity}`:`${curve}${amp}`;
    const name=isDiff?`${item.nome} ${selection.poli} · ${selection.corrente} · tipo ${type} · ${selection.sensibilita}`:needsDiff?`${item.nome} ${selection.poli} ${curve}${amp} · tipo ${type} · ${selection.sensibilita}`:`${item.nome} ${selection.poli} ${curve}${amp}`;
    return {...item,nome,codice:`${item.codice}-${polesCode}-${config}`,quantita:1,note:'',colore:'',marca:'',serie:''};
  }
  function materialDraftFromCatalog(item){
    const selected=materialVariantSelections[item.codice]||'';let name=item.nome,code=item.codice;
    if(item.varianti?.length){if(!selected){notify('Scegli prima la misura.');return null;}name+=` ${selected}`;code+=`-${selected.replace(/[^a-z0-9]+/gi,'-')}`;}
    const draft={...item,nome:name,codice:code,quantita:1,note:'',colore:'',marca:'',serie:''};
    if(item.protezione){const configured=configuredProtection(item,materialProtectionSelections[item.codice]||{});if(!configured){notify('Completa i dati della protezione.');return null;}return configured;}
    return draft;
  }
  function shareShoppingList(){
    const rows=db.listaSpesa.filter(item=>!item.completato);if(!rows.length){notify('Non ci sono articoli da acquistare nella lista.');return;}
    const lines=['LISTA DELLA SPESA',''];
    for(const category of [...new Set(rows.map(item=>item.categoria||'Altro'))].sort((a,b)=>a.localeCompare(b,'it'))){
      lines.push(category.toLocaleUpperCase('it'));
      for(const item of rows.filter(value=>(value.categoria||'Altro')===category)){
        lines.push(`• ${item.nome} — ${item.quantita} ${item.unita}`);
        for(const detail of [item.colore&&`Colore: ${item.colore}`,item.marca&&`Marca: ${item.marca}`,item.serie&&`Serie: ${item.serie}`].filter(Boolean))lines.push(`  ${detail}`);
        if(item.note)lines.push(`  Nota: ${item.note}`);
      }
      lines.push('');
    }
    const text=lines.join('\n');
    if(navigator.share){navigator.share({title:'Lista della spesa',text}).catch(error=>{if(error?.name!=='AbortError')copyShoppingList(text);});return;}
    copyShoppingList(text);
  }
  async function copyShoppingList(text){try{await navigator.clipboard.writeText(text);notify('Lista copiata: puoi incollarla nel messaggio da inoltrare.');}catch(_){download('lista_della_spesa.txt',text,'text/plain;charset=utf-8');notify('Lista scaricata come file di testo.');}}
  function renderShoppingList(){
    const query=($('material-search')?.value||'').trim().toLocaleLowerCase('it'),catalog=$('material-catalog'),list=$('shopping-list');if(!catalog||!list)return;
    const categories=['Tutte',...new Set(catalogoMateriali.map(item=>item.categoria))],filters=$('material-category-filter');filters.replaceChildren();for(const category of categories){const button=el('button',`chip${materialCategoryFilter===category?' active':''}`,category);button.type='button';button.onclick=()=>{materialCategoryFilter=category;renderShoppingList();};filters.append(button);}
    const customCategories=$('material-category-options');customCategories.replaceChildren();for(const category of categories.slice(1)){const option=document.createElement('option');option.value=category;customCategories.append(option);}
    catalog.replaceChildren();
    const suggestions=catalogoMateriali.filter(item=>(materialCategoryFilter==='Tutte'||item.categoria===materialCategoryFilter)&&(!query||`${item.codice} ${item.nome} ${item.categoria} ${(item.varianti||[]).join(' ')}`.toLocaleLowerCase('it').includes(query)));
    if(!suggestions.length)catalog.append(el('p','hint','Nessun materiale trovato. Puoi inserirlo come articolo personalizzato.'));
    for(const item of suggestions){
      const row=el('article','material-suggestion material-catalog-card'),info=el('div','material-info');info.append(el('strong','',item.nome),el('small','',`${item.categoria} · ${item.unita}`));row.append(info);
      if(item.varianti?.length){row.append(materialSelect('Misura',item.varianti,materialVariantSelections[item.codice]||'',value=>{materialVariantSelections[item.codice]=value;renderShoppingList();}));const add=el('button','button secondary compact','＋ Aggiungi');add.type='button';add.disabled=!(materialVariantSelections[item.codice]);add.onclick=()=>{const draft=materialDraftFromCatalog(item);if(draft)addMaterial(draft);};row.append(add);}
      else if(item.protezione){let state=materialProtectionSelections[item.codice]||{};const update=(key,value)=>{state={...state,[key]:value};materialProtectionSelections[item.codice]=state;renderShoppingList();};const poleOptions=item.protezione==='differenziale'?['2P','3P+N','4P']:poliProtezione;row.append(materialSelect('Poli',poleOptions,state.poli,value=>update('poli',value)),materialSelect('Amperaggio',ampereProtezione,state.corrente,value=>update('corrente',value)));
        if(item.protezione!=='differenziale')row.append(materialSelect('Curva',curveProtezione,state.curva,value=>update('curva',value)));
        if(item.protezione!=='magnetotermico')row.append(materialSelect('Classe',classiDifferenziale,state.classe,value=>update('classe',value)),materialSelect('Sensibilità',sensibilitaDifferenziale,state.sensibilita,value=>update('sensibilita',value)));
        const add=el('button','button secondary compact','＋ Aggiungi protezione');add.type='button';add.disabled=!configuredProtection(item,state);add.onclick=()=>{const draft=configuredProtection(item,state);if(draft)addMaterial(draft);};row.append(add);
      }else{const add=el('button','button secondary compact','＋ Aggiungi');add.type='button';add.onclick=()=>{const draft=materialDraftFromCatalog(item);if(draft){if(needsMaterialDetails(draft))openMaterialDetails(draft);else addMaterial(draft);}};row.append(add);}
      catalog.append(row);
    }
    list.replaceChildren();const share=$('share-shopping-list');if(share)share.disabled=!db.listaSpesa.some(item=>!item.completato);
    if(!db.listaSpesa.length){list.append(el('div','empty','La lista è vuota. Cerca un materiale o aggiungine uno personalizzato.'));return;}
    for(const item of db.listaSpesa){const row=el('article',`material-row${item.completato?' completed':''}`),top=el('div','material-row-top'),check=document.createElement('input');check.type='checkbox';check.checked=item.completato;check.setAttribute('aria-label',`Segna ${item.nome} come acquistato`);check.onchange=()=>{item.completato=check.checked;saveDb();renderShoppingList();};const title=el('div','material-info');title.append(el('strong','',item.nome));const details=[`${item.quantita} ${item.unita}`,item.colore,item.marca,item.serie].filter(Boolean);title.append(el('small','',details.join(' · ')));const remove=el('button','mini-button danger','Elimina');remove.type='button';remove.onclick=()=>{db.listaSpesa=db.listaSpesa.filter(value=>value.id!==item.id);saveDb();renderShoppingList();};top.append(check,title);if(needsMaterialDetails(item)){const edit=el('button','mini-button','Dettagli');edit.type='button';edit.onclick=()=>openMaterialDetails(item,item.id);top.append(edit);}top.append(remove);const fields=el('div','form-grid'),qtyLabel=el('label','','Quantità'),qty=document.createElement('input'),unitLabel=el('label','','Unità'),unit=document.createElement('input');qty.type='number';qty.min='0.01';qty.step='0.01';qty.value=String(item.quantita);unit.value=item.unita;unit.maxLength=30;unit.setAttribute('list','material-unit-options');qtyLabel.append(qty);unitLabel.append(unit);fields.append(qtyLabel,unitLabel);qty.onchange=()=>{const value=Number(String(qty.value).replace(',','.'));if(Number.isFinite(value)&&value>0){item.quantita=value;saveDb();renderShoppingList();}else notify('Inserisci una quantità maggiore di zero.');};unit.onchange=()=>{item.unita=unit.value.trim()||'pz';saveDb();renderShoppingList();};const note=document.createElement('input');note.type='text';note.maxLength=1000;note.placeholder='Nota facoltativa';note.value=item.note||'';note.onchange=()=>{item.note=note.value.trim();saveDb();};row.append(top,fields,note);list.append(row);}
  }
  function addCustomMaterial(event){event.preventDefault();const name=$('material-name').value.trim(),quantity=Number(String($('material-quantity').value||'1').replace(',','.'));if(!name||!Number.isFinite(quantity)||quantity<=0){notify('Inserisci descrizione e quantità valide.');return;}const draft={id:uid('mat'),codice:'',nome:name,categoria:$('material-category').value.trim()||'Personalizzato',unita:$('material-unit').value.trim()||'pz',quantita,note:$('material-note').value.trim(),completato:false,colore:'',marca:'',serie:''};if(needsMaterialDetails(draft))openMaterialDetails(draft,'',true);else{addMaterial(draft);$('material-custom-form').reset();$('material-quantity').value='1';$('material-unit').value='pz';}}
  let panelView='layout',editingDeviceId='';
  function defaultPanelDraft(){return {id:uid('draft'),nome:'Quadro libero',quadroNome:'Quadro libero',quadroNote:'',quadroModuliPerFila:18,quadroNumeroFile:1,quadroElettrico:[],quadroCollegamenti:[]};}
  function panelDraftFromSite(site){return {id:site.id,nome:site.nome,quadroNome:site.quadroNome||site.nome||'Quadro',quadroNote:site.quadroNote||'',quadroModuliPerFila:Number(site.quadroModuliPerFila)||18,quadroNumeroFile:Number(site.quadroNumeroFile)||1,quadroElettrico:(site.quadroElettrico||[]).map(d=>({...d})),quadroCollegamenti:(site.quadroCollegamenti||[]).map(link=>({...link}))};}
  function panelDraftFromLibrary(saved){return {id:uid('draft'),nome:saved.nome,quadroNome:saved.nome,quadroNote:saved.note||'',quadroModuliPerFila:Number(saved.moduliPerFila)||18,quadroNumeroFile:Number(saved.numeroFile)||1,quadroElettrico:(saved.componenti||[]).map(d=>({...d})),quadroCollegamenti:(saved.collegamenti||[]).map(link=>({...link}))};}
  function syncPanelDraftFields(){if(!panelDraft)return;const name=$('board-name').value.trim();panelDraft.quadroNome=name||'Quadro libero';panelDraft.nome=panelDraft.quadroNome;panelDraft.quadroNote=$('board-notes').value;const width=Number($('board-row-width').value),count=Number($('board-row-count').value);if(Number.isInteger(width)&&width>=1&&width<=200)panelDraft.quadroModuliPerFila=width;if(Number.isInteger(count)&&count>=1&&count<=24)panelDraft.quadroNumeroFile=count;$('panel-editor-title').textContent=panelDraft.quadroNome;}
  function fillPanelTargetSelectors(){const openCustomer=$('panel-customer'),openSite=$('panel-site'),saveCustomer=$('panel-save-customer'),saveSite=$('panel-save-site');if(openCustomer&&openSite){const oldC=openCustomer.value,oldS=openSite.value;fillSelect(openCustomer,db.clienti,'Seleziona cliente',oldC);const customer=db.clienti.find(c=>c.id===openCustomer.value);fillSelect(openSite,(customer?.cantieri||[]).map(s=>({id:s.id,nome:`${s.nome}${s.stato==='CHIUSO'?' · CHIUSO':''}`})),'Seleziona cantiere',oldS);}if(saveCustomer&&saveSite){const oldC=saveCustomer.value,oldS=saveSite.value;fillSelect(saveCustomer,db.clienti,'Seleziona cliente',oldC);const customer=db.clienti.find(c=>c.id===saveCustomer.value);fillSelect(saveSite,(customer?.cantieri||[]).map(s=>({id:s.id,nome:`${s.nome}${s.stato==='CHIUSO'?' · CHIUSO':''}`})),'Seleziona cantiere',oldS);}}
  function renderPanelSites(){fillPanelTargetSelectors();if(panelDraft){$('board-name').value=panelDraft.quadroNome||'';$('board-row-width').value=String(panelDraft.quadroModuliPerFila||18);$('board-row-count').value=String(panelDraft.quadroNumeroFile||1);$('board-notes').value=panelDraft.quadroNote||'';}renderPanelBoard();}
  function openPanelEditor(draft,target=null,libraryId=''){panelDraft=draft;panelDraftTarget=target;panelLibraryId=libraryId;panelDraftDirty=false;panelView='layout';panelZoom=1;editingDeviceId='';$('panel-layout-view').classList.add('active');$('panel-wiring-view').classList.remove('active');$('panel-wiring').hidden=true;$('panel-wiring-toggle').textContent='Cablaggio';$('panel-view-switch').classList.remove('wiring-active');$('panel-zoom-reset').textContent='100%';$('panel-builder').hidden=true;$('panel-settings').open=false;$('board-name').value=draft.quadroNome||draft.nome||'Quadro libero';$('board-row-width').value=String(draft.quadroModuliPerFila||18);$('board-row-count').value=String(draft.quadroNumeroFile||1);$('board-notes').value=draft.quadroNote||'';$('tool-panel').hidden=false;document.body.classList.add('panel-editor-open');renderPanelBoard();}
  function startNewPanelBoard(){if(panelDraftDirty&&!confirm('Scartare le modifiche non salvate e creare un nuovo quadro?'))return;openPanelEditor(defaultPanelDraft());}
  function openPanel(customerId,siteId){const site=findSite(customerId,siteId);if(!site){notify('Seleziona un cantiere valido.');return;}nav('tools');selectUtilityTab('panel');$('panel-customer').value=customerId;renderPanelSites();$('panel-site').value=siteId;const target={customerId,siteId};openPanelEditor(panelDraftFromSite(site),target);}
  function openSelectedSiteBoard(){const customerId=$('panel-customer').value,siteId=$('panel-site').value,site=findSite(customerId,siteId);if(!site){notify('Seleziona cliente e cantiere.');return;}openPanel(customerId,siteId);}
  function openPanelLibrary(){renderPanelLibrary();$('panel-library-modal').hidden=false;}
  function renderPanelLibrary(){const root=$('panel-library-list');if(!root)return;const boards=db.quadriSalvati||[];$('panel-library-count').textContent=String(boards.length);root.replaceChildren();if(!boards.length){root.append(el('div','empty','La libreria è vuota. Crea un quadro libero e salvalo qui.'));return;}for(const board of boards){const card=el('article','report-card'),title=el('strong','',board.nome),meta=el('div','report-meta',`${(board.componenti||[]).length} dispositivi · ${board.moduliPerFila||18} moduli per guida · ${(board.collegamenti||[]).length} collegamenti`);card.append(title,meta);if(board.note)card.append(el('div','report-meta',board.note));const actions=el('div','row-actions');for(const [action,label] of [['open','Apri'],['duplicate','Duplica'],['delete','Elimina']]){const button=el('button','mini-button'+(action==='delete'?' danger':''),label);button.type='button';button.dataset.panelLibraryAction=action;button.dataset.panelLibraryId=board.id;actions.append(button);}card.append(actions);root.append(card);}}
  function finishPanelEditor(){document.body.classList.remove('panel-editor-open');$('tool-panel').hidden=true;$('panel-builder').hidden=true;$('panel-settings').open=false;$('panel-save-modal').hidden=true;$('panel-exit-modal').hidden=true;$('panel-library-modal').hidden=true;panelDraft=null;panelDraftTarget=null;panelLibraryId='';panelDraftDirty=false;panelExitAfterSave=false;editingDeviceId='';renderPanelBoard();}
  function requestPanelExit(){if(panelDraftDirty){$('panel-exit-modal').hidden=false;return;}finishPanelEditor();}
  function openPanelSave(){if(!panelDraft)return;syncPanelDraftFields();fillPanelTargetSelectors();if(panelDraftTarget){$('panel-save-customer').value=panelDraftTarget.customerId;fillPanelTargetSelectors();$('panel-save-site').value=panelDraftTarget.siteId;}$('panel-save-error').textContent='';$('panel-save-modal').hidden=false;}
  async function savePanelToLibrary(){if(!panelDraft)return;syncPanelDraftFields();db.quadriSalvati=Array.isArray(db.quadriSalvati)?db.quadriSalvati:[];if(panelLibraryId&&!confirm('Aggiornare il modello esistente nella libreria?'))return;const model={id:panelLibraryId||uid('pan'),nome:panelDraft.quadroNome||'Quadro',note:panelDraft.quadroNote||'',moduliPerFila:panelDraft.quadroModuliPerFila||18,numeroFile:panelDraft.quadroNumeroFile||1,componenti:panelDraft.quadroElettrico.map(d=>({...d})),collegamenti:panelDraft.quadroCollegamenti.map(link=>({...link}))};const existing=db.quadriSalvati.findIndex(item=>item.id===model.id);if(existing>=0)db.quadriSalvati[existing]=model;else db.quadriSalvati.push(model);if(!await saveDb())return;panelLibraryId=model.id;panelDraftDirty=false;renderPanelLibrary();$('panel-save-modal').hidden=true;notify('Quadro salvato in libreria.');if(panelExitAfterSave)finishPanelEditor();}
  async function savePanelToSite(){if(!panelDraft)return;syncPanelDraftFields();const customerId=$('panel-save-customer').value,siteId=$('panel-save-site').value,site=findSite(customerId,siteId);if(!site){$('panel-save-error').textContent='Seleziona cliente e cantiere.';return;}const sameTarget=panelDraftTarget?.customerId===customerId&&panelDraftTarget?.siteId===siteId;if(!sameTarget&&(site.quadroElettrico||[]).length&&!confirm(`Il cantiere “${site.nome}” ha già un quadro. Vuoi sostituirlo?`))return;site.quadroNome=panelDraft.quadroNome||'Quadro';site.quadroNote=panelDraft.quadroNote||'';site.quadroModuliPerFila=panelDraft.quadroModuliPerFila||18;site.quadroNumeroFile=panelDraft.quadroNumeroFile||1;site.quadroElettrico=panelDraft.quadroElettrico.map(d=>({...d}));site.quadroCollegamenti=panelDraft.quadroCollegamenti.map(link=>({...link}));if(!await saveDb())return;panelDraftTarget={customerId,siteId};panelDraftDirty=false;$('panel-save-modal').hidden=true;notify('Quadro salvato nel cantiere.');if(panelExitAfterSave)finishPanelEditor();}
  function svgNode(tag,attrs={},text){const node=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));if(text!==undefined)node.textContent=String(text);return node;}
  function renderPanelBoard(){const root=$('panel-board');if(!root)return;root.replaceChildren();const board=panelDraft||findSite($('panel-customer').value,$('panel-site').value),summary=$('panel-summary'),from=$('wire-from'),to=$('wire-to');if(!board){summary.textContent='';root.append(el('div','empty','Crea un quadro libero oppure apri un quadro collegato a un cantiere.'));return;}const devices=board.quadroElettrico||[],links=board.quadroCollegamenti||[];if(from&&to){const oldFrom=from.value,oldTo=to.value,options=devices.map(d=>({id:d.id,nome:`${d.sigla||d.descrizione||deviceCatalog[d.tipologia]||'Apparecchio'} · ${deviceCatalog[d.tipologia]||d.tipologia}`}));fillSelect(from,options,'Seleziona apparecchio');fillSelect(to,options,'Seleziona apparecchio');from.value=oldFrom;to.value=oldTo;}const linksRoot=$('panel-links');if(linksRoot){linksRoot.replaceChildren();for(const link of links){const a=devices.find(d=>d.id===link.daComponenteId),b=devices.find(d=>d.id===link.aComponenteId),row=el('div','wire-row'),bar=el('i','wire-color');bar.style.background=link.colore;row.append(bar,el('span','',`${a?.sigla||a?.descrizione||'?'}.​${link.daMorsetto} → ${b?.sigla||b?.descrizione||'?'}.​${link.aMorsetto} · ${link.conduttore}`));const remove=el('button','mini-button danger','Rimuovi');remove.type='button';remove.onclick=()=>removeWire(board.id,link.id);row.append(remove);linksRoot.append(row);}}
    const rowWidth=Math.max(1,Math.min(200,Number(board.quadroModuliPerFila)||18)),plannedRows=Math.min(24,Math.max(1,Number(board.quadroNumeroFile)||1)),unit=38,rowHeight=144,marginX=18,marginY=20,rows=Array.from({length:plannedRows},()=>[]);let rowIndex=0,used=0;for(const [index,d] of devices.entries()){const width=Math.max(1,Math.min(60,Number(d.moduli)||1))*Math.max(1,Number(d.quantita)||1);let gap=Math.min(2,Math.max(0,Number(d.spazioPrimaModuli)||0));if(d.nuovaGuidaPrima&&rows[rowIndex]?.length){rowIndex++;used=0;}while(rowIndex>=rows.length)rows.push([]);if(rows[rowIndex].length&&used+gap+width>rowWidth){rowIndex++;used=0;while(rowIndex>=rows.length)rows.push([]);gap=0;}rows[rowIndex].push({device:d,index,width,gapBefore:gap});used+=gap+width;}const maxModules=Math.max(rowWidth,...rows.map(items=>items.reduce((n,item)=>n+item.width+(item.gapBefore||0),0))),svgWidth=Math.max(420,marginX*2+maxModules*unit+24),svgHeight=marginY*2+rows.length*rowHeight,svg=svgNode('svg',{viewBox:`0 0 ${svgWidth} ${svgHeight}`,width:Math.round(svgWidth*panelZoom),height:Math.round(svgHeight*panelZoom),role:'img','aria-label':`Disegno del quadro ${board.quadroNome||board.nome||'libero'}`}),positions=new Map();
    rows.forEach((items,r)=>{const y=marginY+r*rowHeight,railModules=Math.max(rowWidth,items.reduce((n,item)=>n+item.width+(item.gapBefore||0),0)),railWidth=Math.max(180,railModules*unit+24);svg.append(svgNode('text',{x:marginX,y:y+11,fill:'#53636d','font-size':10,'font-weight':700},`FILA ${r+1}`));svg.append(svgNode('rect',{x:marginX,y:y+18,width:railWidth,height:106,rx:9,fill:'#d7dde0',stroke:'#a8b2b7'}));svg.append(svgNode('rect',{x:marginX+6,y:y+67,width:Math.max(168,railWidth-12),height:18,rx:4,fill:'#8b979d'}));for(let slot=0;slot<=railModules;slot++)svg.append(svgNode('line',{x1:marginX+12+slot*unit,y1:y+89,x2:marginX+12+slot*unit,y2:y+116,stroke:'#a6b0b5','stroke-width':1}));let x=marginX+12;for(const {device:d,index,width,gapBefore=0} of items){x+=gapBefore*unit;const w=Math.max(30,width*unit),gx=x,gy=y+31;positions.set(d.id,{x:gx+w/2,y:gy+3});const group=svgNode('g',{transform:'translate(0 0)','data-device-id':d.id,'data-device-index':index,tabindex:0,role:'button','aria-label':`${d.sigla||'Apparecchio'} ${d.descrizione||deviceCatalog[d.tipologia]||d.tipologia}, trascina o tocca per modificare`});group.append(svgNode('rect',{x:gx,y:gy,width:w,height:76,rx:6,fill:'#f1f4f5',stroke:'#687a83','stroke-width':1.4}));const accent=d.categoria==='Distribuzione'?'#2f9e78':d.categoria==='Alimentazione'?'#e29932':d.categoria==='Comando'?'#7d68b2':'#d34b45';group.append(svgNode('rect',{x:gx,y:gy+17,width:w,height:5,fill:accent}));group.append(svgNode('text',{x:gx+w/2,y:gy+13,'text-anchor':'middle',fill:'#263640','font-size':Math.min(12,Math.max(8,w/7)),'font-weight':800},d.sigla||d.descrizione||deviceCatalog[d.tipologia]||'Apparecchio'));const detail=[d.correnteNominaleA!=null?`${fmt(d.correnteNominaleA,1)} A`:'',d.curva||'',d.tipoDifferenziale||'',d.sensibilitaDifferenzialeMa?`${d.sensibilitaDifferenzialeMa} mA`:'',d.configurazioneContatti||'',d.ingressi?`${d.ingressi} IN · ${d.uscite} OUT`:'' ].filter(Boolean).join(' · ');group.append(svgNode('text',{x:gx+w/2,y:gy+39,'text-anchor':'middle',fill:'#344b57','font-size':Math.min(10,Math.max(7,w/8))},detail||`${d.poli}P · ${d.moduli}M`));const secondary=[d.circuito||deviceCatalog[d.tipologia]||d.tipologia,['rele','contattore'].includes(d.tipologia)?'Bobina A1/A2':''].filter(Boolean).join(' · ');group.append(svgNode('text',{x:gx+w/2,y:gy+55,'text-anchor':'middle',fill:'#435761','font-size':Math.min(9,Math.max(7,w/8))},secondary));if(d.latoNeutro&&d.latoNeutro!=='na')group.append(svgNode('text',{x:d.latoNeutro==='left'?gx+3:gx+w-3,y:gy+72,'text-anchor':d.latoNeutro==='left'?'start':'end',fill:'#1769aa','font-size':9,'font-weight':700},d.latoNeutro==='left'?'N ←':'→ N'));const duplicate=svgNode('text',{x:gx+4,y:gy+12,fill:'#435761','font-size':11,'font-weight':700,'data-action':'duplicate','data-device-id-action':d.id},'⧉'),remove=svgNode('text',{x:gx+w-4,y:gy+12,'text-anchor':'end',fill:'#8d2e2e','font-size':13,'font-weight':800,'data-action':'remove','data-device-id-action':d.id},'×');group.append(duplicate,remove);svg.append(group);x+=w;}});
    if(panelView==='wiring'){for(const link of links){const a=positions.get(link.daComponenteId),b=positions.get(link.aComponenteId);if(!a||!b)continue;const lane=Math.max(a.y,b.y)+48;svg.append(svgNode('path',{d:`M ${a.x} ${a.y+78} L ${a.x} ${lane} L ${b.x} ${lane} L ${b.x} ${b.y+78}`,fill:'none',stroke:link.colore,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'}));svg.append(svgNode('text',{x:(a.x+b.x)/2,y:lane-4,'text-anchor':'middle',fill:link.colore,'font-size':9,'font-weight':700},`${link.conduttore}: ${link.daMorsetto} → ${link.aMorsetto}`));}}
    root.append(svg);const total=devices.reduce((n,d)=>n+(Number(d.moduli)||1)*(Number(d.quantita)||1),0);summary.textContent=`${board.quadroNome||board.nome||'Quadro libero'} · ${total} moduli · ${rows.length} file DIN`;if($('panel-editor-title'))$('panel-editor-title').textContent=board.quadroNome||board.nome||'Quadro libero';
    svg.addEventListener('click',event=>{const action=event.target?.getAttribute?.('data-action'),id=event.target?.getAttribute?.('data-device-id-action');if(action==='remove'){removeDevice(id);return;}if(action==='duplicate'){duplicatePanelDevice(id);return;}const group=event.target.closest?.('[data-device-id]');if(group)selectDeviceForEdit(group.dataset.deviceId);});let drag=null;svg.addEventListener('pointerdown',event=>{const g=event.target.closest?.('[data-device-id]');if(!g||event.target.getAttribute?.('data-action'))return;drag={id:g.dataset.deviceId,index:Number(g.dataset.deviceIndex),x:event.clientX,y:event.clientY,group:g};g.setPointerCapture?.(event.pointerId);});svg.addEventListener('pointermove',event=>{if(!drag)return;const scale=svg.getBoundingClientRect().width/svg.viewBox.baseVal.width||1;drag.group.setAttribute('transform',`translate(${(event.clientX-drag.x)/scale} ${(event.clientY-drag.y)/scale})`);drag.group.setAttribute('opacity','.72');});const finishDrag=event=>{if(!drag)return;const current=drag,rect=svg.getBoundingClientRect(),scale=svg.viewBox.baseVal.width/rect.width||1,y=(event.clientY-rect.top)*scale;current.group.setAttribute('transform','translate(0 0)');current.group.setAttribute('opacity','1');if(Math.hypot(event.clientX-current.x,event.clientY-current.y)>12){const r=Math.max(0,Math.min(rows.length-1,Math.floor((y-marginY)/rowHeight))),dropX=(event.clientX-rect.left)*scale,target=rows[r]?.map(item=>({index:item.index,center:positions.get(item.device.id)?.x})).find(item=>item.index!==current.index&&item.center>dropX);let nextIndex=target?target.index:(rows[r]?.at(-1)?.index+1??devices.length),moved=devices.splice(current.index,1)[0];if(current.index<nextIndex)nextIndex--;devices.splice(Math.max(0,nextIndex),0,moved);panelDraftDirty=true;renderPanelBoard();}drag=null;};svg.addEventListener('pointerup',finishDrag);svg.addEventListener('pointercancel',()=>{if(drag){drag.group.setAttribute('transform','translate(0 0)');drag.group.setAttribute('opacity','1');}drag=null;});
  }
  function updatePanelSpecialFields(){const type=$('device-type').value,isSelector=type==='selettore-012',isRelay=type==='rele';$('selector-config-wrap').hidden=!isSelector;$('relay-config-wrap').hidden=!isRelay;$('device-poles').disabled=isSelector;}
  function setSelectorConfiguration(){const inputs=Number($('device-selector-inputs').value);$('device-poles').value=String(inputs);$('device-modules').value=inputs===1?'2':'3';}
  function setRelayContactConfiguration(){const contacts=$('device-relay-contacts').value;if(contacts==='4 scambi'){$('device-poles').value='4';$('device-modules').value='4';}else if(contacts){$('device-poles').value='2';$('device-modules').value='2';}}
  function setNeutralDefaultForPoleCount(){const type=$('device-type').value,usesNeutral=['magnetotermico','magnetotermico-differenziale','differenziale','sezionatore'].includes(type);if(usesNeutral)$('device-neutral').value=Number($('device-poles').value)===2?'right':'na';}
  function removeDevice(id){const board=panelDraft;if(!board)return;const index=board.quadroElettrico.findIndex(d=>d.id===id);if(index<0||!confirm('Rimuovere questo apparecchio dal quadro?'))return;const removed=board.quadroElettrico.splice(index,1)[0];board.quadroCollegamenti=(board.quadroCollegamenti||[]).filter(link=>link.daComponenteId!==removed.id&&link.aComponenteId!==removed.id);if(removed.id===editingDeviceId)resetDeviceEditor();panelDraftDirty=true;renderPanelBoard();}
  function duplicatePanelDevice(id){const board=panelDraft,item=board?.quadroElettrico.find(d=>d.id===id);if(!item)return;const clone={...item,id:uid('comp'),sigla:`${item.sigla||'QF'}-copia`};board.quadroElettrico.splice(board.quadroElettrico.indexOf(item)+1,0,clone);panelDraftDirty=true;renderPanelBoard();}
  function resetDeviceEditor(){editingDeviceId='';$('add-device').textContent='＋ Aggiungi apparecchio';$('cancel-device-edit').hidden=true;$('device-sigla').value='';$('device-circuit').value='';$('device-label').value='';$('device-current').value='';$('device-curve').value='';$('device-diff-type').value='';$('device-diff-sensitivity').value='';$('device-neutral').value='na';$('device-gap-before').value='0';$('device-new-row').value='false';$('device-selector-inputs').value='1';$('device-relay-contacts').value='';updatePanelSpecialFields();}
  function selectDeviceForEdit(id){const device=panelDraft?.quadroElettrico.find(item=>item.id===id);if(!device)return;editingDeviceId=id;$('device-type').value=device.tipologia;$('device-sigla').value=device.sigla||'';$('device-circuit').value=device.circuito||'';$('device-label').value=device.descrizione||'';$('device-poles').value=String(device.poli||1);$('device-modules').value=String(device.moduli||1);$('device-gap-before').value=String(device.spazioPrimaModuli??0);$('device-new-row').value=String(Boolean(device.nuovaGuidaPrima));$('device-current').value=device.correnteNominaleA==null?'':String(device.correnteNominaleA).replace('.',',');$('device-curve').value=device.curva||'';$('device-diff-type').value=device.tipoDifferenziale||'';$('device-diff-sensitivity').value=device.sensibilitaDifferenzialeMa==null?'':String(device.sensibilitaDifferenzialeMa);$('device-neutral').value=device.latoNeutro||'na';$('device-selector-inputs').value=String(device.ingressi||1);$('device-relay-contacts').value=device.configurazioneContatti||'';updatePanelSpecialFields();$('add-device').textContent='Salva modifiche';$('cancel-device-edit').hidden=false;$('panel-builder').hidden=false;$('panel-builder').scrollTop=0;}
  function addDevice(){const board=panelDraft;if(!board){notify('Crea o apri un quadro prima di aggiungere dispositivi.');return;}const type=$('device-type').value,inputs=type==='selettore-012'?Number($('device-selector-inputs').value):0,outputs=inputs?inputs*2:0,poles=type==='selettore-012'?inputs:Number($('device-poles').value),modules=Number($('device-modules').value),currentText=String($('device-current').value||'').trim().replace(',','.'),current=currentText===''?null:Number(currentText),sensitivityText=$('device-diff-sensitivity').value.trim(),sensitivity=sensitivityText===''?null:Number(sensitivityText),contacts=type==='rele'?$('device-relay-contacts').value:'';if(!Number.isInteger(poles)||poles<1||poles>8||!Number.isInteger(modules)||modules<1||modules>60||(current!==null&&(!Number.isFinite(current)||current<0||current>10000))||(sensitivity!==null&&(!Number.isInteger(sensitivity)||sensitivity<0||sensitivity>10000))){notify('Controlla poli, moduli, corrente e sensibilità.');return;}syncPanelDraftFields();const items=board.quadroElettrico||(board.quadroElettrico=[]),existing=items.find(item=>item.id===editingDeviceId),label=$('device-label').value.trim()||deviceCatalog[type]||'Dispositivo',sigla=$('device-sigla').value.trim()||existing?.sigla||`QF${items.length+1}`,entry={id:existing?.id||uid('comp'),tipologia:type,descrizione:label,quantita:existing?.quantita||1,categoria:deviceCategories[type]||'Personalizzato',poli:poles,moduli:modules,spazioPrimaModuli:Number($('device-gap-before').value),nuovaGuidaPrima:$('device-new-row').value==='true',latoNeutro:$('device-neutral').value,personalizzato:type==='altro',sigla,circuito:$('device-circuit').value.trim(),correnteNominaleA:current,curva:$('device-curve').value.trim(),tipoDifferenziale:$('device-diff-type').value.trim(),sensibilitaDifferenzialeMa:sensitivity,ingressi:inputs,uscite:outputs,configurazioneContatti:contacts};if(existing)items[items.indexOf(existing)]=entry;else items.push(entry);panelDraftDirty=true;resetDeviceEditor();$('panel-builder').hidden=true;renderPanelBoard();}
  function savePanelMeta(){if(!panelDraft)return;const row=Number($('board-row-width').value),count=Number($('board-row-count').value);if(!Number.isInteger(row)||row<1||row>200||!Number.isInteger(count)||count<1||count>24){notify('Imposta da 1 a 200 moduli per fila e da 1 a 24 guide DIN.');return;}syncPanelDraftFields();panelDraftDirty=true;renderPanelBoard();}
  function addWire(){const board=panelDraft;if(!board){notify('Crea o apri un quadro prima di cablare.');return;}const from=$('wire-from').value,to=$('wire-to').value;if(!from||!to||from===to){notify('Scegli due apparecchi diversi.');return;}const kind=$('wire-kind').value,colors={Fase:'#c62828',Neutro:'#1565c0',Terra:'#388e3c',Comando:'#ef6c00'};if(!Array.isArray(board.quadroCollegamenti))board.quadroCollegamenti=[];board.quadroCollegamenti.push({id:uid('wire'),daComponenteId:from,daMorsetto:$('wire-from-terminal').value.trim()||'L',aComponenteId:to,aMorsetto:$('wire-to-terminal').value.trim()||'L',conduttore:kind,colore:colors[kind]||'#616161'});panelDraftDirty=true;renderPanelBoard();}
  function removeWire(_siteId,id){const board=panelDraft;if(!board)return;board.quadroCollegamenti=(board.quadroCollegamenti||[]).filter(link=>link.id!==id);panelDraftDirty=true;renderPanelBoard();}
  function setDeviceDefaults(){const type=$('device-type').value,defaults={magnetotermico:[1,1],'magnetotermico-differenziale':[2,2],differenziale:[2,2],sezionatore:[2,2],'scaricatore-spd':[2,2],portafusibile:[1,1],'protezione-motore':[3,3],contattore:[3,2],rele:[2,2],orologio:[1,2],'orologio-astronomico':[1,2],'rele-passo-passo':[1,1],'selettore-012':[1,2],'commutatore-inversione':[3,3],'commutatore-stella-triangolo':[3,4],'pulsante-modulare':[1,1],'spia-modulare':[1,1],trasformatore:[1,3],alimentatore:[1,3],'contatore-energia':[2,2],'selettore-voltmetro':[4,2],'selettore-amperometro':[2,2],'barra-pettine':[1,1],'barra-neutro':[1,2],'barra-terra':[1,2],morsettiera:[1,2],'morsettiera-distribuzione':[4,4],'blocco-distribuzione':[4,3],altro:[1,1]}[type]||[1,1];$('device-poles').value=defaults[0];$('device-modules').value=defaults[1];$('device-neutral').value='na';$('device-gap-before').value='0';$('device-new-row').value='false';$('device-selector-inputs').value='1';$('device-relay-contacts').value='';setNeutralDefaultForPoleCount();updatePanelSpecialFields();}
  async function sharePanelDrawing(){const board=panelDraft,source=$('panel-board').querySelector('svg');if(!board||!source){notify('Aggiungi un apparecchio prima di esportare.');return;}const baseHeight=Number(source.getAttribute('height'))||300,width=Number(source.getAttribute('width'))||600,title=board.quadroNome||board.nome||'Quadro',exportSvg=svgNode('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:`0 0 ${width} ${baseHeight+76}`,width,height:baseHeight+76});exportSvg.append(svgNode('text',{x:20,y:24,fill:'#17232b','font-size':16,'font-weight':700},title));if(board.quadroNote)exportSvg.append(svgNode('text',{x:20,y:42,fill:'#354650','font-size':10},board.quadroNote.slice(0,180)));const drawing=svgNode('g',{transform:'translate(0 48)'});Array.from(source.childNodes).forEach(node=>drawing.append(node.cloneNode(true)));exportSvg.append(drawing);exportSvg.append(svgNode('text',{x:20,y:baseHeight+68,fill:'#596970','font-size':9},'Disegno orientativo: verificare componenti, morsetti e collegamenti prima dell’uso.'));const blob=new Blob([new XMLSerializer().serializeToString(exportSvg)],{type:'image/svg+xml'}),safeName=(title||'quadro').toLowerCase().replace(/[^a-z0-9_-]+/g,'-').replace(/^-|-$/g,'')||'quadro',file=new File([blob],`${safeName}.svg`,{type:'image/svg+xml'});try{if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:`Disegno ${title}`});return;}}catch(error){if(error?.name==='AbortError')return;console.warn(error);}const url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=file.name;document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Disegno SVG esportato. Puoi aprirlo o inoltrarlo.');}  function parseUtilityNumber(id){return Number(String($(id).value??'').trim().replace(',','.'));}
  function clearResult(id){$(id).textContent='';}
  let calcThreePhase=false,generalCopper=true,guidedThreePhase=false,guidedCopper=true,motorThreePhase=true,conversionReverse=false;
  function setChipPair(first,second,firstSelected){$(first).classList.toggle('active',firstSelected);$(second).classList.toggle('active',!firstSelected);}
  function setGeneralKind(reset=true){const length=$('general-kind').value==='max-length';$('general-a-label').firstChild.textContent=length?'Sezione cavo (mm²)':'Potenza (kW)';$('general-b-label').firstChild.textContent=length?'Caduta ammessa (%)':'Tensione (V)';$('max-length-fields').hidden=!length;$('power-factor-label').hidden=length;if(reset){$('general-a').value=length?'2,5':'1';$('general-b').value=length?'3':calcThreePhase?'400':'230';$('general-voltage').value=calcThreePhase?'400':'230';$('general-current').value='16';$('power-factor').value='0,9';clearResult('general-result');}}
  function calcGeneral(){const length=$('general-kind').value==='max-length',a=parseUtilityNumber('general-a'),b=parseUtilityNumber('general-b'),rho=generalCopper?.0175:.028;let answer;if(length){const voltage=parseUtilityNumber('general-voltage'),current=parseUtilityNumber('general-current'),allowed=voltage*b/100;answer=voltage>0&&current>0&&allowed>0&&a>0?allowed*a/((calcThreePhase?Math.sqrt(3):2)*rho*current*.9):NaN;}else{const pf=parseUtilityNumber('power-factor');answer=a>0&&b>0&&pf>0&&pf<=1?a*1000/((calcThreePhase?Math.sqrt(3):1)*b*pf):NaN;}$('general-result').textContent=Number.isFinite(answer)?`Risultato: ${fmt(answer,3)}${length?' m':' A'}`:'Controlla i valori inseriti.';}
  function calcArea(){const a=parseUtilityNumber('area-a'),b=parseUtilityNumber('area-b'),volume=$('area-kind').value==='volume',c=parseUtilityNumber('area-c'),result=volume?(a>0&&b>0&&c>0?a*b*c:NaN):(a>0&&b>0?a*b:NaN),customer=db.clienti.find(x=>x.id===$('area-customer').value),site=customer?.cantieri.find(x=>x.id===$('area-site').value),context=site?` · ${customer.nome} / ${site.nome}`:customer?` · ${customer.nome}`:'';$('area-result').textContent=Number.isFinite(result)?`${volume?'Volume stimato':'Superficie stimata'}: ${fmt(result,2)} ${volume?'m³':'m²'}${context}`:'Controlla i valori inseriti.';}
  function calcGuided(){const v=parseUtilityNumber('guided-voltage'),ib=parseUtilityNumber('guided-current'),length=parseUtilityNumber('guided-length'),section=parseUtilityNumber('guided-section'),pf=parseUtilityNumber('guided-cosphi'),limit=parseUtilityNumber('guided-limit'),inA=parseUtilityNumber('guided-in'),iz=parseUtilityNumber('guided-iz');if(![v,ib,length,section,pf,limit,inA,iz].every(Number.isFinite)||v<=0||ib<=0||length<=0||section<=0||pf<0.01||pf>1||limit<=0||inA<=0||iz<=0){$('guided-result').textContent='Controlla i valori: devono essere positivi e cos φ compreso tra 0 e 1.';return;}const rho=guidedCopper?.0175:.028,drop=(guidedThreePhase?Math.sqrt(3):2)*rho*length*ib*pf/section,percent=drop/v*100,dropOk=percent<=limit,currentOk=ib<=inA&&inA<=iz;$('guided-result').textContent=`Caduta stimata: ${fmt(drop,2)} V (${fmt(percent,2)}%) · ${dropOk?'OK':'OLTRE IL LIMITE'}\nIb ${fmt(ib,2)} A ≤ In ${fmt(inA,2)} A ≤ Iz ${fmt(iz,2)} A · ${currentOk?'OK':'DA VERIFICARE'}`;}
  function calcMotor(){const power=parseUtilityNumber('motor-power'),voltage=parseUtilityNumber('motor-voltage'),cosphi=parseUtilityNumber('motor-cosphi'),eff=parseUtilityNumber('motor-efficiency'),divisor=voltage*cosphi*eff*(motorThreePhase?Math.sqrt(3):1);$('motor-result').textContent=power>0&&voltage>0&&cosphi>0&&cosphi<=1&&eff>0&&eff<=1&&divisor>0?`Corrente nominale stimata: ${fmt(power*1000/divisor,2)} A`:'Controlla i valori inseriti.';}
  function convertValue(){const value=parseUtilityNumber('conversion-value');if(!Number.isFinite(value)){$('conversion-result').textContent='Inserisci un valore valido.';return;}const kind=$('conversion-kind').value,rev=conversionReverse;let output,label;if(kind==='area'){if(value<=0){$('conversion-result').textContent='La sezione o il valore AWG deve essere valido.';return;}if(!rev){const d=Math.sqrt(4*value/Math.PI),awg=36-39*Math.log10(d/0.127)/Math.log10(92);output=Math.round(awg);label=`${fmt(value)} mm² ≈ AWG ${output} (controlla la misura commerciale)`;}else{const d=.127*Math.pow(92,(36-value)/39);output=Math.PI*d*d/4;label=`AWG ${fmt(value)} ≈ ${fmt(output,3)} mm²`;}}else if(kind==='length'){output=rev?value/3.28084:value*3.28084;label=rev?`${fmt(value)} ft = ${fmt(output)} m`:`${fmt(value)} m = ${fmt(output)} ft`;}else if(kind==='voltage'){output=rev?value/Math.sqrt(2):value*Math.sqrt(2);label=rev?`${fmt(value)} V di picco = ${fmt(output)} V efficaci`:`${fmt(value)} V efficaci = ${fmt(output)} V di picco`;}else if(kind==='power'){output=rev?value/1.35962:value*1.35962;label=rev?`${fmt(value)} CV = ${fmt(output)} kW`:`${fmt(value)} kW = ${fmt(output)} CV`;}else if(kind==='diameter'){if(value<=0){$('conversion-result').textContent='Il diametro deve essere maggiore di zero.';return;}const mm=rev?value*25.4:value;if(!Number.isFinite(mm)){$('conversion-result').textContent='Il diametro è fuori intervallo.';return;}const nearest=pgThreadSizes.reduce((best,row)=>Math.abs(row[1]-mm)<Math.abs(best[1]-mm)?row:best);label=rev?`${fmtPrecise(value)} pollici = ${fmtPrecise(mm)} mm · PG più vicino: ${nearest[0]} (Ø esterno filetto ${fmtPrecise(nearest[1],2)} mm)`: `${fmtPrecise(value)} mm = ${fmtPrecise(mm/25.4)} pollici · PG più vicino: ${nearest[0]} (Ø esterno filetto ${fmtPrecise(nearest[1],2)} mm)`;}else{output=rev?(value-32)*5/9:value*9/5+32;label=rev?`${fmt(value)} °F = ${fmt(output)} °C`:`${fmt(value)} °C = ${fmt(output)} °F`;}$('conversion-result').textContent=label;}
  const pinRange=(first,last)=>Array.from({length:last-first+1},(_,index)=>String(first+index));
  const makePinout=(id,name,grid,contacts,view,note='',colored=false)=>({id,name,grid,pins:contacts.map(([pin,signal])=>({pin,signal})),view,note,colored});
  const pinouts=[
    makePinout('rj45b','RJ45 · Ethernet T568B',[pinRange(1,8)],[['1','Bianco/arancio'],['2','Arancio'],['3','Bianco/verde'],['4','Blu'],['5','Bianco/blu'],['6','Verde'],['7','Bianco/marrone'],['8','Marrone']],'Plug lato contatti, linguetta lontana; da sinistra a destra.','',true),
    makePinout('rj45a','RJ45 · Ethernet T568A',[pinRange(1,8)],[['1','Bianco/verde'],['2','Verde'],['3','Bianco/arancio'],['4','Blu'],['5','Bianco/blu'],['6','Arancio'],['7','Bianco/marrone'],['8','Marrone']],'Plug lato contatti, linguetta lontana; da sinistra a destra.','',true),
    makePinout('poe-a','RJ45 · PoE Mode A',[pinRange(1,8)],[['1','Coppia dati 1 + alimentazione'],['2','Coppia dati 1 + alimentazione'],['3','Coppia dati 2 + alimentazione'],['4','Spare nel 10/100'],['5','Spare nel 10/100'],['6','Coppia dati 2 + alimentazione'],['7','Spare nel 10/100'],['8','Spare nel 10/100']],'Plug lato contatti, linguetta lontana; da sinistra a destra.','La polarità e la modalità dipendono dall’apparato PoE: non applicare tensioni manualmente.',true),
    makePinout('poe-b','RJ45 · PoE Mode B',[pinRange(1,8)],[['1','Dati'],['2','Dati'],['3','Dati'],['4','Alimentazione su coppia spare'],['5','Alimentazione su coppia spare'],['6','Dati'],['7','Alimentazione su coppia spare'],['8','Alimentazione su coppia spare']],'Plug lato contatti, linguetta lontana; da sinistra a destra.','La polarità e la modalità dipendono dall’apparato PoE: non applicare tensioni manualmente.',true),
    makePinout('rj9','RJ-9 · cornetta 4P4C',[pinRange(1,4)],[['1','Contatto esterno'],['2','Contatto interno'],['3','Contatto interno'],['4','Contatto esterno']],'Lato contatti plug, linguetta lontana; numeri 1–4 da sinistra.','La funzione dei conduttori varia con telefono e cornetta; qui è mostrato l’ordine dei contatti.'),
    makePinout('rj11','RJ-11 · 6P2C (una linea)',[pinRange(1,6)],[['1','Non cablato'],['2','Non cablato'],['3','Ring linea 1'],['4','Tip linea 1'],['5','Non cablato'],['6','Non cablato']],'Lato contatti plug, linguetta lontana; numeri 1–6 da sinistra.'),
    makePinout('rj14','RJ-14 · 6P4C (due linee)',[pinRange(1,6)],[['1','Non cablato'],['2','Ring linea 2'],['3','Ring linea 1'],['4','Tip linea 1'],['5','Tip linea 2'],['6','Non cablato']],'Lato contatti plug, linguetta lontana; numeri 1–6 da sinistra.'),
    makePinout('rj25','RJ-25 · 6P6C (tre linee)',[pinRange(1,6)],[['1','Ring linea 3'],['2','Ring linea 2'],['3','Ring linea 1'],['4','Tip linea 1'],['5','Tip linea 2'],['6','Tip linea 3']],'Lato contatti plug, linguetta lontana; numeri 1–6 da sinistra.'),
    makePinout('rj48','RJ-48C · T1 (8P8C)',[pinRange(1,8)],[['1','Ricezione Ring (R1)'],['2','Ricezione Tip (T1)'],['3','Non usato'],['4','Trasmissione Ring'],['5','Trasmissione Tip'],['6','Non usato'],['7','Non usato'],['8','Non usato']],'Plug lato contatti, linguetta lontana; numeri 1–8 da sinistra.','Esempio RJ-48C per T1; controlla sempre la variante dell’apparato.'),
    makePinout('usb-a','USB-A · USB 2.0',[pinRange(1,4)],[['1','VBUS +5 V'],['2','D−'],['3','D+'],['4','GND']],'Vista frontale della presa; linguetta isolante in basso.'),
    makePinout('usb-mini','USB Mini-B · USB 2.0',[pinRange(1,5)],[['1','VBUS +5 V'],['2','D−'],['3','D+'],['4','ID'],['5','GND']],'Vista frontale lato innesto; controlla il disegno del ricettacolo specifico.'),
    makePinout('usb-micro','USB Micro-B · USB 2.0',[pinRange(1,5)],[['1','VBUS +5 V'],['2','D−'],['3','D+'],['4','ID'],['5','GND']],'Vista frontale lato innesto; controlla il disegno del ricettacolo specifico.'),
    makePinout('usb-c','USB-C · 24 contatti',[['A1','A2','A3','A4','A5','A6','A7','A8','A9','A10','A11','A12'],['B12','B11','B10','B9','B8','B7','B6','B5','B4','B3','B2','B1']],[['A1','GND'],['A2','TX1+'],['A3','TX1−'],['A4','VBUS'],['A5','CC1'],['A6','D+'],['A7','D−'],['A8','SBU1'],['A9','VBUS'],['A10','RX2−'],['A11','RX2+'],['A12','GND'],['B1','GND'],['B2','TX2+'],['B3','TX2−'],['B4','VBUS'],['B5','CC2'],['B6','D+'],['B7','D−'],['B8','SBU2'],['B9','VBUS'],['B10','RX1−'],['B11','RX1+'],['B12','GND']],'Presa vista frontale; fila A in alto, fila B in basso (ordine fisico speculare).','USB-C è reversibile: funzioni effettive dipendono da cavo e modalità supportate.'),
    makePinout('hdmi','HDMI · Type A (19 pin)',[['1','3','5','7','9','11','13','15','17','19'],['2','4','6','8','10','12','14','16','18']],[['1','TMDS Data2+'],['2','Schermo Data2'],['3','TMDS Data2−'],['4','TMDS Data1+'],['5','Schermo Data1'],['6','TMDS Data1−'],['7','TMDS Data0+'],['8','Schermo Data0'],['9','TMDS Data0−'],['10','TMDS Clock+'],['11','Schermo Clock'],['12','TMDS Clock−'],['13','CEC'],['14','Utility / HEC'],['15','DDC SCL'],['16','DDC SDA'],['17','Massa DDC/CEC'],['18','+5 V'],['19','Hot Plug Detect']],'Presa vista frontale: dispari 1–19 in alto, pari 2–18 in basso, entrambe le file in ordine crescente.','Schema Type A; Mini e Micro HDMI hanno forma e viste differenti.'),
    makePinout('vga','VGA · DE-15',[pinRange(1,5),pinRange(6,10),pinRange(11,15)],[['1','Rosso'],['2','Verde'],['3','Blu'],['4','ID2 / riservato'],['5','Massa'],['6','Ritorno rosso'],['7','Ritorno verde'],['8','Ritorno blu'],['9','+5 V'],['10','Massa sincronismi'],['11','ID0 / riservato'],['12','DDC SDA'],['13','H-Sync'],['14','V-Sync'],['15','DDC SCL']],'Vista frontale lato contatti del DE-15; pin 1–5 nella fila corta in alto.'),
    makePinout('dvi','DVI-D · Dual Link (24+1)',[pinRange(1,8),pinRange(9,16),pinRange(17,24),['C']],[['1','TMDS Data2−'],['2','TMDS Data2+'],['3','Schermo Data2/4'],['4','TMDS Data4−'],['5','TMDS Data4+'],['6','DDC Clock'],['7','DDC Data'],['8','Non collegato su DVI-D'],['9','TMDS Data1−'],['10','TMDS Data1+'],['11','Schermo Data1/3'],['12','TMDS Data3−'],['13','TMDS Data3+'],['14','+5 V'],['15','Massa'],['16','Hot Plug Detect'],['17','TMDS Data0−'],['18','TMDS Data0+'],['19','Schermo Data0/5'],['20','TMDS Data5−'],['21','TMDS Data5+'],['22','Schermo Clock'],['23','TMDS Clock+'],['24','TMDS Clock−'],['C','Lama piatta']],'Vista frontale lato contatti DVI-D; pin 1–8 in alto, lama piatta a lato.','DVI-I aggiunge i contatti analogici attorno alla lama; DVI-D single-link ha meno contatti.'),
    makePinout('scart','SCART · 21 contatti',[['20','18','16','14','12','10','8','6','4','2'],['19','17','15','13','11','9','7','5','3','1'],['21 · schermo']],[['1','Audio destro OUT'],['2','Audio destro IN'],['3','Audio sinistro OUT'],['4','Massa audio'],['5','Massa blu'],['6','Audio sinistro IN'],['7','Blu RGB IN'],['8','Commutazione TV/AV'],['9','Massa verde'],['10','Clock (non sempre usato)'],['11','Verde RGB IN'],['12','Dati (non sempre usato)'],['13','Massa rosso'],['14','Massa dati'],['15','Rosso RGB IN / crominanza'],['16','Blanking / commutazione RGB'],['17','Massa video'],['18','Massa blanking'],['19','Video OUT'],['20','Video IN'],['21','Schermo / massa telaio']],'Vista frontale presa TV: fila superiore pari da 20 a 2, inferiore dispari da 19 a 1; schermo sul bordo.','IN/OUT sono riferiti al televisore. Alcuni pin ausiliari possono non essere collegati.'),
    makePinout('rs232', 'RS-232 · DE-9 (DTE)',[pinRange(1,5),pinRange(6,9)],[['1','DCD'],['2','RXD'],['3','TXD'],['4','DTR'],['5','GND'],['6','DSR'],['7','RTS'],['8','CTS'],['9','RI']],'Vista frontale lato pin; fila 1–5 sopra, 6–9 sotto.'),
    makePinout('firewire4','FireWire · IEEE 1394a 4 pin',[pinRange(1,4)],[['1','TPB−'],['2','TPB+'],['3','TPA−'],['4','TPA+']],'Vista frontale lato contatti; orientamento secondo la forma della presa.','La versione a 4 pin non porta alimentazione bus.'),
    makePinout('firewire6','FireWire · IEEE 1394a 6 pin',[pinRange(1,3),pinRange(4,6)],[['1','VP · alimentazione bus'],['2','VG · massa bus'],['3','TPB−'],['4','TPB+'],['5','TPA−'],['6','TPA+']],'Vista frontale del ricettacolo; pin VP e VG devono accoppiarsi per primi.'),
    makePinout('firewire9','FireWire 800 · IEEE 1394b 9 pin',[pinRange(1,5),pinRange(6,9)],[['1','TPB−'],['2','TPB+'],['3','TPA−'],['4','TPA+'],['5','TPA Reference'],['6','Ground'],['7','Cable ID'],['8','VP · alimentazione'],['9','TPB Reference']],'Vista frontale lato contatti del ricettacolo 9 pin.','Schede madri possono avere cablaggi proprietari; questo schema è della presa IEEE 1394b.'),
    makePinout('molex','Molex · alimentazione PC 4 pin',[pinRange(1,4)],[['1','+12 V · giallo'],['2','GND · nero'],['3','GND · nero'],['4','+5 V · rosso']],'Vista frontale del connettore; controlla il lato cavo se cabli il plug.'),
    makePinout('sata-data','SATA · dati 7 pin',[pinRange(1,7)],[['1','GND'],['2','A+ · trasmissione'],['3','A− · trasmissione'],['4','GND'],['5','B− · ricezione'],['6','B+ · ricezione'],['7','GND']],'Vista frontale lato contatti del ricettacolo dati.'),
    makePinout('sata-power','SATA · alimentazione 15 pin',[pinRange(1,15)],[['1','+3,3 V'],['2','+3,3 V'],['3','+3,3 V'],['4','GND'],['5','GND'],['6','GND'],['7','+5 V'],['8','+5 V'],['9','+5 V'],['10','GND'],['11','Riservato / attività secondo implementazione'],['12','GND'],['13','+12 V'],['14','+12 V'],['15','+12 V']],'Vista frontale lato contatti del ricettacolo; 15 contatti in un’unica fila.','La funzione del pin 11 dipende dalla specifica e dal dispositivo collegato.')
  ];
  let selectedPinoutContact='';
  function pinoutColor(signal){const value=signal.toLocaleLowerCase('it');if(value.includes('bianco/arancio'))return'#f4ede0';if(value.includes('bianco/verde'))return'#eff3e9';if(value.includes('bianco/blu'))return'#e9f0f9';if(value.includes('bianco/marrone'))return'#f2ece7';if(value.includes('arancio')||value.includes('orange'))return'#ef8a43';if(value.includes('verde')||value.includes('green'))return'#48a568';if(value.includes('blu')||value.includes('blue'))return'#4381cc';if(value.includes('marrone')||value.includes('brown'))return'#795548';if(value.includes('rosso')||value.includes('+5 v'))return'#c83b3b';if(value.includes('giallo')||value.includes('+12 v'))return'#e4c247';if(value.includes('nero')||value.includes('gnd')||value.includes('massa'))return'#525a61';return'#a8b5c4';}
  function renderPinout(){
    const root=$('pinout-table'),select=$('pinout-kind');if(!root||!select)return;
    const previous=select.value||'rj45b';select.replaceChildren(...pinouts.map(item=>{const option=el('option','',item.name);option.value=item.id;return option;}));select.value=pinouts.some(item=>item.id===previous)?previous:pinouts[0].id;
    const data=pinouts.find(item=>item.id===select.value)||pinouts[0];if(!data.pins.some(pin=>pin.pin===selectedPinoutContact))selectedPinoutContact=data.pins[0]?.pin||'';root.replaceChildren(el('strong','pinout-title',data.name),el('p','hint pinout-view',data.view));
    const columns=Math.max(...data.grid.map(row=>row.length)),cellWidth=columns>=12?32:columns>=10?36:44,gap=5,width=Math.max(320,columns*(cellWidth+gap)+32),height=55+data.grid.length*64,svg=svgNode('svg',{class:'pinout-vector',viewBox:`0 0 ${width} ${height}`,role:'img','aria-label':`Disegno vettoriale ${data.name}`});
    const shell=svgNode('rect',{x:7,y:15,width:width-14,height:height-22,rx:data.colored?13:8,fill:'#cbd3d8',stroke:'#59656c','stroke-width':2});svg.append(shell);
    if(data.colored){svg.append(svgNode('path',{d:`M ${width*.36} 15 L ${width*.41} 4 L ${width*.59} 4 L ${width*.64} 15 Z`,fill:'#cbd3d8',stroke:'#59656c','stroke-width':1.5}));svg.append(svgNode('rect',{x:18,y:34,width:width-36,height:22,rx:4,fill:'#68757b'}));}
    else svg.append(svgNode('text',{x:width/2,y:30,'text-anchor':'middle','font-size':10,fill:'#27343b','font-weight':700},'VISTA SCHEMATICA · NUMERAZIONE FRONTALE'));
    data.grid.forEach((row,rowIndex)=>{const rowWidth=row.length*(cellWidth+gap)-gap,left=(width-rowWidth)/2,y= data.colored?64+rowIndex*58:48+rowIndex*58;row.forEach((pin,index)=>{const entry=data.pins.find(item=>item.pin===pin),signal=entry?.signal||'',x=left+index*(cellWidth+gap),selected=pin===selectedPinoutContact,group=svgNode('g',{tabindex:0,role:'button','aria-label':`Contatto ${pin}: ${signal}`,class:'pinout-contact'});group.append(svgNode('rect',{x,y,width:cellWidth,height:29,rx:4,fill:data.colored&&signal.toLocaleLowerCase('it').startsWith('bianco/')?'#f5f1e8':pinoutColor(signal),stroke:selected?'#285ec8':'#39474f','stroke-width':selected?3:1.3}));if(data.colored&&signal.toLocaleLowerCase('it').startsWith('bianco/'))group.append(svgNode('path',{d:`M ${x+3} ${y+24} L ${x+cellWidth-3} ${y+5}`,stroke:pinoutColor(signal.slice(7)),'stroke-width':5}));group.append(svgNode('text',{x:x+cellWidth/2,y:y+44,'text-anchor':'middle','font-size':Math.min(11,cellWidth>=40?11:9),fill:'#17232b','font-weight':selected?800:600},pin));group.addEventListener('click',()=>{selectedPinoutContact=pin;renderPinout();});group.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectedPinoutContact=pin;renderPinout();}});svg.append(group);});});
    const diagram=el('div','pinout-diagram');diagram.append(svg);root.append(diagram);
    const selected=data.pins.find(pin=>pin.pin===selectedPinoutContact);if(selected)root.append(el('div','pinout-selected',`Contatto ${selected.pin} · ${selected.signal}`));if(data.note)root.append(el('p','hint pinout-warning',data.note));
    const table=document.createElement('table'),body=document.createElement('tbody');for(const entry of data.pins){const row=document.createElement('tr'),number=document.createElement('th'),signal=document.createElement('td');row.className=entry.pin===selectedPinoutContact?'pinout-row-selected':'';row.tabIndex=0;number.scope='row';number.textContent=entry.pin;signal.textContent=entry.signal;row.append(number,signal);row.onclick=()=>{selectedPinoutContact=entry.pin;renderPinout();};table.append(body);body.append(row);}root.append(table,el('p','hint','Il disegno è schematico. Verifica sempre il tipo di connettore e il lato di osservazione prima di cablare.'));
  }
  function renderPhotoSites(){const c=db.clienti.find(x=>x.id===$('photo-customer').value),select=$('photo-site'),previous=select.value,targets=[];if(c)targets.push({id:'__cliente__',nome:'Foto cliente'});targets.push(...(c?.cantieri||[]));fillSelect(select,targets,'Seleziona destinazione',previous);if(c&&!select.value)select.value=c.cantieri.length?'':'__cliente__';}
  function photoTarget(){const c=db.clienti.find(x=>x.id===$('photo-customer').value);if(!c)return null;if($('photo-site').value==='__cliente__')return {customer:c,site:null,photos:c.fotoData||(c.fotoData=[]),name:c.nome};const site=c.cantieri.find(x=>x.id===$('photo-site').value);return site?{customer:c,site,photos:site.fotoData||(site.fotoData=[]),name:site.nome}:null;}
  function renderPhotos(){
    const root=$('photo-gallery');if(!root)return;remotePhotoObjectUrls.forEach(url=>URL.revokeObjectURL(url));remotePhotoObjectUrls=[];root.replaceChildren();const target=photoTarget();
    if(!target){root.append(el('div','empty','Seleziona un cliente e una destinazione per vedere le foto.'));return;}
    const shared=cloudPhotoMetadata.filter(photo=>photo.customer_id===target.customer.id&&(photo.site_id||null)===(target.site?.id||null));
    if(!target.photos.length&&!shared.length){root.append(el('div','empty',target.site?'Nessuna foto salvata in questo cantiere.':'Nessuna foto generale salvata per questo cliente.'));return;}
    for(const [index,src]of target.photos.entries()){
      const item=el('article','photo-item'),img=document.createElement('img');
      const luogo=target.site?`Cliente: ${target.customer.nome} · Cantiere: ${target.site.nome}`:`Cliente: ${target.customer.nome} · Foto non associate a un cantiere`;
      img.src=src;img.alt=`Foto ${index+1}. ${luogo}`;
      const photoId=(target.site?.fotoCloudIds||target.customer.fotoCloudIds||[])[index]||'',photoMeta=cloudPhotoMetadata.find(photo=>photo.id===photoId);
      const meta=el('div','photo-meta',`${luogo}${photoMeta?' · Condivisa nel gruppo':''}`),actions=el('div','photo-actions');
      const share=el('button','mini-button','Condividi');share.setAttribute('aria-label',`Condividi foto ${index+1}. ${luogo}`);share.onclick=()=>sharePhoto(src,target,index);
      const remove=el('button','mini-button danger','Elimina');remove.setAttribute('aria-label',`Elimina foto ${index+1}`);remove.hidden=Boolean(photoId&&photoMeta&&photoMeta.uploaded_by!==CloudRegistro.currentUserId()&&!cloudMembership?.can_manage_photos);remove.onclick=async()=>{if(!confirm('Eliminare la foto?'))return;if(photoId){if(!navigator.onLine){notify('Per eliminare una foto condivisa serve la connessione.');return;}try{await CloudRegistro.deletePhoto(photoId);cloudPhotoMetadata=cloudPhotoMetadata.filter(photo=>photo.id!==photoId);}catch(error){notify(`Eliminazione foto non riuscita: ${error.message}`);return;}}target.photos.splice(index,1);const ids=target.site?(target.site.fotoCloudIds||[]):(target.customer.fotoCloudIds||[]);ids.splice(index,1);await saveDb(false);renderPhotos();};
      actions.append(share,remove);item.append(img,meta,actions);root.append(item);
    }
    for(const photo of shared){if((target.site?.fotoCloudIds||target.customer.fotoCloudIds||[]).includes(photo.id))continue;const item=el('article','photo-item'),img=document.createElement('img'),luogo=target.site?`Cliente: ${target.customer.nome} · Cantiere: ${target.site.nome}`:`Cliente: ${target.customer.nome} · Foto non associate a un cantiere`;img.alt=`Foto condivisa. ${luogo}`;img.loading='lazy';const preview=async()=>{try{const blob=await CloudRegistro.fetchPhoto(photo.id),url=URL.createObjectURL(blob);if(!img.isConnected){URL.revokeObjectURL(url);return;}remotePhotoObjectUrls.push(url);img.src=url;}catch(error){img.alt=`Foto non disponibile. ${luogo}`;}};if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();preview();}});observer.observe(img);}else preview();const meta=el('div','photo-meta',`${luogo} · Foto condivisa nel gruppo`),actions=el('div','photo-actions'),load=el('button','mini-button','Apri foto');load.onclick=async()=>{load.disabled=true;try{const blob=await CloudRegistro.fetchPhoto(photo.id),dataUrl=await blobToDataUrl(blob);if(!cloudMembership||cloudMembership.workspace_id!==cloudPhotoMetadataWorkspace)throw Error('Gruppo cambiato; riapri la galleria.');target.photos.push(dataUrl);const ids=target.site?(target.site.fotoCloudIds||(target.site.fotoCloudIds=[])):(target.customer.fotoCloudIds||(target.customer.fotoCloudIds=[]));ids.push(photo.id);await saveDb(false);renderPhotos();}catch(error){notify(`Foto non disponibile: ${error.message}`);load.disabled=false;}};actions.append(load);if(photo.uploaded_by===CloudRegistro.currentUserId()||cloudMembership?.can_manage_photos){const remove=el('button','mini-button danger','Elimina');remove.onclick=async()=>{if(!confirm('Eliminare la foto condivisa dal gruppo?'))return;try{await CloudRegistro.deletePhoto(photo.id);cloudPhotoMetadata=cloudPhotoMetadata.filter(item=>item.id!==photo.id);renderPhotos();}catch(error){notify(`Eliminazione foto non riuscita: ${error.message}`);}};actions.append(remove);}item.append(img,meta,actions);root.append(item);}
    if(cloudPhotoMetadataWorkspace!==cloudMembership?.workspace_id&&CloudRegistro.currentWorkerUrl()&&cloudMembership?.status==='active'&&(cloudMembership.can_view_photos||cloudMembership.can_manage_photos)){loadCloudPhotoMetadata().then(renderPhotos);}
  }
  function blobToDataUrl(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);});}
  async function loadCloudPhotoMetadata(){if(!cloudMembership||cloudMembership.status!=='active'||!CloudRegistro.currentWorkerUrl()||!(cloudMembership.can_view_photos||cloudMembership.can_manage_photos))return[];const workspaceId=cloudMembership.workspace_id;if(cloudPhotoMetadataWorkspace===workspaceId)return cloudPhotoMetadata;if(cloudPhotoMetadataPromise)return cloudPhotoMetadataPromise;const pending=CloudRegistro.listPhotos(workspaceId).then(rows=>{if(cloudMembership?.workspace_id!==workspaceId)return[];cloudPhotoMetadata=rows;cloudPhotoMetadataWorkspace=workspaceId;return rows;}).catch(error=>{console.warn('Elenco foto cloud non disponibile',error);return[];});cloudPhotoMetadataPromise=pending;try{return await pending;}finally{if(cloudPhotoMetadataPromise===pending)cloudPhotoMetadataPromise=null;}}
  function photoSlug(value){return String(value||'foto').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,48)||'foto';}
  async function sharePhoto(src,target,index){
    try{
      const match=/^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/.exec(String(src));if(!match)throw Error('Foto non disponibile in un formato condivisibile.');
      const binary=atob(match[1]),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
      const blob=new Blob([bytes],{type:'image/jpeg'}),filename=`${photoSlug(target.customer.nome)}_${photoSlug(target.site?.nome||'foto_cliente')}_${index+1}.jpg`;
      const text=target.site?`Cliente: ${target.customer.nome}\nCantiere: ${target.site.nome}`:`Cliente: ${target.customer.nome}\nFoto non associate a un cantiere`;
      if(navigator.share&&typeof File==='function'){
        const file=new File([blob],filename,{type:'image/jpeg'});
        let supportaFile=false;try{supportaFile=typeof navigator.canShare==='function'&&navigator.canShare({files:[file]});}catch(_){supportaFile=false;}
        if(supportaFile){try{await navigator.share({files:[file],title:'Foto registro ore',text});return;}catch(error){if(error?.name==='AbortError')return;}}
      }
      const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
      notify('Foto scaricata con cliente e cantiere nel nome: puoi inoltrarla dalla galleria del dispositivo.');
    }catch(error){if(error?.name==='AbortError')return;console.error(error);notify('Non è stato possibile condividere la foto.');}
  }
  async function addPhotos(files){const target=photoTarget();if(!target){notify('Seleziona cliente e destinazione.');return;}for(const file of files){if(!file.type.startsWith('image/'))continue;if(target.photos.length>=200){notify('Massimo 200 foto per destinazione.');break;}try{const data=await compressImage(file);if(data.length>2800200){notify('Foto troppo grande anche dopo la compressione.');continue;}target.photos.push(data);const ids=target.site?(target.site.fotoCloudIds||(target.site.fotoCloudIds=[])):(target.customer.fotoCloudIds||(target.customer.fotoCloudIds=[]));ids.push('');}catch(error){console.error(error);notify('Una foto non è stata caricata.');}}await saveDb();renderPhotos();$('photo-input').value='';}
  function compressImage(file){return new Promise((resolve,reject)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const scale=Math.min(1,1280/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);canvas.toBlob(blob=>{if(!blob){reject(Error('Compressione non riuscita'));return;}const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);},'image/jpeg',.68);};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Immagine non leggibile'));};img.src=url;});}
  function renderPhotoSitesAndGallery(){renderPhotoSites();renderPhotos();}
  function renderBoardOnScreen(){renderBoard();}
  function openPhotoManager(customerId,siteId){nav('register');$('photo-customer').value=customerId;renderPhotoSites();$('photo-site').value=siteId||'__cliente__';renderPhotos();$('photo-modal').hidden=false;}
  function openSettings(){$('setting-name').value=db.nomeOperaio;$('setting-hours').value=String(db.orePredefiniteRapportino).replace('.',',');$('setting-overtime-rate').value=String(db.tariffaStraordinarioEuroOra).replace('.',',');$('settings-modal').hidden=false;}
  async function saveSettings(){const hoursValue=Number(String($('setting-hours').value).trim().replace(',','.')),rate=Number(String($('setting-overtime-rate').value).trim().replace(',','.'));if(!Number.isFinite(hoursValue)||hoursValue<.5||hoursValue>24||!Number.isFinite(rate)||rate<0||rate>100000){notify('Inserisci ore tra 0,5 e 24 e una tariffa tra 0 e 100.000 €/h.');return;}const previous=db;db={...db,nomeOperaio:$('setting-name').value.trim()||'Operaio',orePredefiniteRapportino:hoursValue,tariffaStraordinarioEuroOra:rate};if(selectedType==='LAVORO'){hours=remainingHoursForDate();updateHours();}if(!await saveDb()){db=previous;renderAll();return;}$('settings-modal').hidden=true;notify('Impostazioni salvate.');}
  async function signOutAccount(){await CloudRegistro.signOut();cloudMembership=null;accountMemberships=[];platformMaster=false;cloudPhotoMetadata=[];cloudPhotoMetadataWorkspace='';workspaceDbKey=KEY;document.body.classList.remove('account-readonly','account-report-readonly','platform-only');$('cloud-choice').hidden=true;$('company-picker-modal').hidden=true;$('platform-workspaces-modal').hidden=true;$('auth-password').value='';await showAccountLogin('Disconnesso.');}
  function nav(screen){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===`screen-${screen}`));document.querySelectorAll('.nav-button').forEach(b=>b.classList.toggle('active',b.dataset.screen===screen));$('screen-title').textContent=({entry:'Compila',register:'Anagrafica',board:'Registro',tools:'Utility'})[screen]||'Registro Ore';if(screen==='board')renderBoard();if((screen==='board'||screen==='register')&&cloudMembership?.status==='active'&&workspaceIsReady(cloudMembership.workspace_id)&&!workspaceHasPendingSync(cloudMembership.workspace_id)&&$('cloud-choice').hidden&&$('auth-screen').hidden&&navigator.onLine)void syncCloudNow(false);if(screen==='tools')showUtilityHome();window.scrollTo(0,0);}
  function bind(){
    $('expense-only').onclick = () => {
      hours = 0;
      updateHours();
      $('expenses').focus();
      $('expenses').select();
    };
    $('report-date').value=dateIso();$('type-options').replaceChildren(...TYPES.map(type=>{const b=el('button','chip',type);b.dataset.type=type;b.onclick=()=>setType(type);return b;}));setType('LAVORO');
    $('auth-form').addEventListener('submit',async event=>{event.preventDefault();$('auth-error').classList.remove('auth-success');$('auth-error').textContent='Accesso in corso…';$('auth-submit').disabled=true;try{await CloudRegistro.signIn($('auth-email').value,$('auth-password').value);await enterSignedInAccount();$('auth-password').value='';}catch(error){$('auth-error').textContent=error.message;}finally{$('auth-submit').disabled=false;}});$('auth-forgot').onclick=requestAccountPasswordReset;
    $('invite-form').addEventListener('submit',async event=>{event.preventDefault();const recovery=$('invite-form').dataset.mode==='recovery';$('invite-error').textContent=recovery?'Aggiornamento password…':'Attivazione in corso…';$('invite-submit').disabled=true;try{const password=$('invite-password').value;if(password.length<8||password!==$('invite-password-confirm').value)throw Error('Le password devono coincidere e contenere almeno 8 caratteri.');await CloudRegistro.completeInvite(password);await enterSignedInAccount();$('invite-form').reset();}catch(error){$('invite-error').textContent=error.message;}finally{$('invite-submit').disabled=false;}});
    $('account-sync').onclick=()=>syncCloudNow(true);$('account-restore').onclick=restoreCloudSnapshot;
    $('invite-cancel').onclick=()=>{CloudRegistro.cancelAuthSetup();$('invite-form').reset();showAccountLogin('',false);};
    $('account-company').onclick=()=>showWorkspacePicker(accountMemberships);$('account-platform-manage').onclick=openPlatformWorkspaces;$('auth-workspaces').onclick=openPlatformWorkspaces;$('account-manage').onclick=()=>openMemberManager();$('workspace-create-form').addEventListener('submit',createCompany);$('member-invite-form').addEventListener('submit',submitMemberInvite);$('member-close').onclick=()=>$('member-modal').hidden=true;$('member-modal').onclick=event=>{if(event.target===$('member-modal'))$('member-modal').hidden=true;};
    document.querySelectorAll('[data-close-modal]').forEach(button=>button.onclick=()=>{if(button.dataset.closeModal==='platform-workspaces-modal'&&document.body.classList.contains('platform-only'))signOutAccount();else $(button.dataset.closeModal).hidden=true;});$('company-picker-modal').onclick=event=>{if(event.target===$('company-picker-modal'))$('company-picker-modal').hidden=true;};$('platform-workspaces-modal').onclick=event=>{if(event.target===$('platform-workspaces-modal')){if(document.body.classList.contains('platform-only'))signOutAccount();else $('platform-workspaces-modal').hidden=true;}};
    $('platform-workspaces-list').addEventListener('click',event=>{const button=event.target.closest('button');if(button?.dataset.workspaceId){$('platform-workspaces-modal').hidden=true;openMemberManager(button.dataset.workspaceId);}});
    $('account-photo-cloud').onclick=()=>{$('photo-worker-url').value=CloudRegistro.currentWorkerUrl();$('photo-worker-error').textContent='';$('photo-cloud-modal').hidden=false;};$('photo-worker-save').onclick=connectPhotoWorker;$('photo-cloud-close').onclick=()=>$('photo-cloud-modal').hidden=true;$('photo-cloud-modal').onclick=event=>{if(event.target===$('photo-cloud-modal'))$('photo-cloud-modal').hidden=true;};
    $('account-signout').onclick=signOutAccount;$('platform-signout').onclick=signOutAccount;
    $('cloud-use-remote').onclick=async()=>{try{await applyRemoteArchive(pendingRemoteArchive);}catch(error){notify(error.message);}};
    $('cloud-upload-local').onclick=uploadLocalArchive;
    $('cloud-cancel').onclick=async()=>{await CloudRegistro.signOut();cloudMembership=null;accountMemberships=[];platformMaster=false;workspaceDbKey=KEY;$('cloud-choice').hidden=true;$('auth-password').value='';await showAccountLogin('Accesso annullato.');};
    document.querySelectorAll('.nav-button').forEach(b=>b.addEventListener('click',()=>nav(b.dataset.screen)));
    $('customer-status').onchange=renderCustomers;$('customer-search').oninput=renderCustomers;
    $('profile-button').onclick=openSettings;$('profile-name').onclick=openSettings;$('settings-open').onclick=openSettings;$('settings-close').onclick=$('settings-cancel').onclick=()=>$('settings-modal').hidden=true;$('settings-modal').onclick=e=>{if(e.target===$('settings-modal'))$('settings-modal').hidden=true;};$('settings-save').onclick=saveSettings;
    $('add-customer').onclick=addCustomer;$('customer-select').onchange=renderSelects;$('site-select').onchange=renderSelects;$('photo-customer').onchange=()=>{renderPhotoSites();renderPhotos();};$('photo-site').onchange=renderPhotos;$('panel-customer').onchange=renderPanelSites;$('panel-site').onchange=renderPanelSites;$('panel-save-customer').onchange=renderPanelSites;
    $('close-photo-modal').onclick=()=>{$('photo-modal').hidden=true;};$('photo-modal').onclick=e=>{if(e.target===$('photo-modal'))$('photo-modal').hidden=true;};$('undo-import').onclick=undoLastImport;
    $('report-date').onchange=()=>{$('protocol').value='';refreshHoursFromDailyRemainder();};$('copy-last').onclick=copyLast;$('save-report').onclick=saveReport;$('hours-minus').onclick=()=>{hours=Math.max(0,hours-.5);updateHours();};$('hours-plus').onclick=()=>{hours=Math.min(24,hours+.5);updateHours();};document.querySelectorAll('[data-hours]').forEach(b=>b.onclick=()=>{hours=Number(b.dataset.hours);updateHours();});
    $('report-conflict-keep-local').onclick=()=>chooseReportConflict(true);$('report-conflict-keep-remote').onclick=()=>chooseReportConflict(false);$('report-conflict-later').onclick=()=>{$('report-conflict-modal').hidden=true;pendingReportConflict=null;};$('month-prev').onclick=()=>monthChange(-1);$('month-next').onclick=()=>monthChange(1);['filter-type','filter-customer'].forEach(id=>$(id).onchange=renderBoard);$('search').oninput=renderBoard;$('check-gaps').onclick=checkGaps;$('export-csv').onclick=exportCsv;$('print-report').onclick=exportReportPdf;$('report-pdf-share').onclick=shareReportPdf;$('report-pdf-close').onclick=resetReportPdf;$('export-backup').onclick=exportBackup;$('import-backup').onclick=()=>$('backup-file').click();$('backup-file').onchange=e=>importBackup(e.target.files?.[0]);
    document.querySelectorAll('.utility-tab').forEach(b=>b.onclick=()=>selectUtilityTab(b.dataset.utilityTab));document.querySelectorAll('[data-utility-open]').forEach(b=>b.onclick=()=>openUtilityTool(b.dataset.utilityOpen,b.dataset.utilityTarget));$('utility-back').onclick=showUtilityHome;$('utility-search').oninput=filterUtilityMenu;$('material-search').oninput=renderShoppingList;$('material-custom-form').addEventListener('submit',addCustomMaterial);$('share-shopping-list').onclick=shareShoppingList;$('material-detail-close').onclick=$('material-detail-cancel').onclick=closeMaterialDetails;$('material-detail-save').onclick=saveMaterialDetails;$('material-detail-brand').oninput=refreshMaterialBrandSuggestions;$('material-detail-modal').onclick=event=>{if(event.target===$('material-detail-modal'))closeMaterialDetails();};$('panel-new-board').onclick=startNewPanelBoard;$('panel-open-site').onclick=openSelectedSiteBoard;$('panel-open-library').onclick=openPanelLibrary;$('panel-exit').onclick=requestPanelExit;$('panel-save-open').onclick=openPanelSave;$('panel-save-library').onclick=savePanelToLibrary;$('panel-save-site-button').onclick=savePanelToSite;$('panel-share-button').onclick=sharePanelDrawing;$('share-panel').onclick=sharePanelDrawing;$('panel-exit-save').onclick=()=>{panelExitAfterSave=true;$('panel-exit-modal').hidden=true;openPanelSave();};$('panel-exit-discard').onclick=finishPanelEditor;$('panel-exit-cancel').onclick=()=>$('panel-exit-modal').hidden=true;$('panel-save-modal').onclick=event=>{if(event.target===$('panel-save-modal')){panelExitAfterSave=false;$('panel-save-modal').hidden=true;}};$('panel-save-modal').querySelector('[data-close-modal]').onclick=()=>{panelExitAfterSave=false;$('panel-save-modal').hidden=true;};$('panel-library-list').onclick=async event=>{const button=event.target.closest('[data-panel-library-action]');if(!button)return;const saved=db.quadriSalvati.find(item=>item.id===button.dataset.panelLibraryId);if(!saved)return;if(button.dataset.panelLibraryAction==='open'){$('panel-library-modal').hidden=true;openPanelEditor(panelDraftFromLibrary(saved),null,saved.id);}else if(button.dataset.panelLibraryAction==='duplicate'){db.quadriSalvati.push({...saved,id:uid('pan'),nome:`${saved.nome} · copia`,componenti:(saved.componenti||[]).map(d=>({...d,id:uid('comp')})),collegamenti:(saved.collegamenti||[]).map(link=>({...link,id:uid('wire')}))});await saveDb();renderPanelLibrary();notify('Copia aggiunta alla libreria.');}else if(button.dataset.panelLibraryAction==='delete'&&confirm(`Eliminare “${saved.nome}” dalla libreria?`)){db.quadriSalvati=db.quadriSalvati.filter(item=>item.id!==saved.id);await saveDb();renderPanelLibrary();}};$('panel-settings-toggle').onclick=()=>{$('panel-settings').open=!$('panel-settings').open;if($('panel-settings').open){$('panel-builder').hidden=true;$('panel-wiring').hidden=true;$('board-name').focus();}};$('panel-materials-toggle').onclick=()=>{$('panel-builder').hidden=!$('panel-builder').hidden;if(!$('panel-builder').hidden){$('panel-settings').open=false;$('panel-wiring').hidden=true;$('panel-builder').scrollTop=0;}};$('panel-wiring-toggle').onclick=()=>{if(panelView==='wiring')$('panel-layout-view').click();else{$('panel-builder').hidden=true;$('panel-settings').open=false;$('panel-wiring-view').click();}};$('panel-zoom-in').onclick=()=>{panelZoom=Math.min(1.6,panelZoom+.1);$('panel-zoom-reset').textContent=`${Math.round(panelZoom*100)}%`;renderPanelBoard();};$('panel-zoom-out').onclick=()=>{panelZoom=Math.max(.65,panelZoom-.1);$('panel-zoom-reset').textContent=`${Math.round(panelZoom*100)}%`;renderPanelBoard();};$('panel-zoom-reset').onclick=()=>{panelZoom=1;$('panel-zoom-reset').textContent='100%';renderPanelBoard();};document.querySelectorAll('[data-quick-device]').forEach(button=>button.onclick=()=>{if(!panelDraft)return;const type=button.dataset.quickDevice;$('device-type').value=type;setDeviceDefaults();if(button.dataset.quickPoles)$('device-poles').value=button.dataset.quickPoles;if(button.dataset.quickModules)$('device-modules').value=button.dataset.quickModules;if(button.dataset.quickNeutral)$('device-neutral').value=button.dataset.quickNeutral;else setNeutralDefaultForPoleCount();$('device-sigla').value=`QF${panelDraft.quadroElettrico.length+1}`;$('device-label').value=deviceCatalog[type]||'Dispositivo';$('device-type').scrollIntoView({block:'nearest'});});$('add-device').onclick=addDevice;$('cancel-device-edit').onclick=resetDeviceEditor;$('device-type').onchange=setDeviceDefaults;$('device-poles').onchange=setNeutralDefaultForPoleCount;$('device-selector-inputs').onchange=setSelectorConfiguration;$('device-relay-contacts').onchange=setRelayContactConfiguration;$('board-name').onchange=savePanelMeta;$('board-notes').onchange=savePanelMeta;$('board-row-width').onchange=savePanelMeta;$('board-row-count').onchange=savePanelMeta;$('add-wire').onclick=addWire;
    $('panel-layout-view').onclick=()=>{panelView='layout';$('panel-layout-view').classList.add('active');$('panel-wiring-view').classList.remove('active');$('panel-wiring').hidden=true;$('panel-wiring-toggle').textContent='Cablaggio';renderPanelBoard();};$('panel-wiring-view').onclick=()=>{panelView='wiring';$('panel-wiring-view').classList.add('active');$('panel-layout-view').classList.remove('active');$('panel-wiring').hidden=false;$('panel-wiring-toggle').textContent='Piano DIN';renderPanelBoard();};
    $('calc-single').onclick=()=>{calcThreePhase=false;setChipPair('calc-single','calc-three',true);setGeneralKind();};$('calc-three').onclick=()=>{calcThreePhase=true;setChipPair('calc-single','calc-three',false);setGeneralKind();};$('general-kind').onchange=()=>setGeneralKind();$('calc-general').onclick=calcGeneral;
    ['general-a','general-b','general-voltage','general-current','power-factor'].forEach(id=>$(id).oninput=()=>clearResult('general-result'));
    $('general-copper').onclick=()=>{generalCopper=true;setChipPair('general-copper','general-aluminium',true);clearResult('general-result');};$('general-aluminium').onclick=()=>{generalCopper=false;setChipPair('general-copper','general-aluminium',false);clearResult('general-result');};
    $('area-kind').onchange=()=>{$('area-height-label').hidden=$('area-kind').value!=='volume';clearResult('area-result');};$('calc-area').onclick=calcArea;['area-a','area-b','area-c'].forEach(id=>$(id).oninput=()=>clearResult('area-result'));
    $('guided-single').onclick=()=>{guidedThreePhase=false;$('guided-voltage').value='230';setChipPair('guided-single','guided-three',true);clearResult('guided-result');};$('guided-three').onclick=()=>{guidedThreePhase=true;$('guided-voltage').value='400';setChipPair('guided-single','guided-three',false);clearResult('guided-result');};$('guided-copper').onclick=()=>{guidedCopper=true;setChipPair('guided-copper','guided-aluminium',true);clearResult('guided-result');};$('guided-aluminium').onclick=()=>{guidedCopper=false;setChipPair('guided-copper','guided-aluminium',false);clearResult('guided-result');};$('calc-guided').onclick=calcGuided;
    ['guided-voltage','guided-current','guided-length','guided-section','guided-cosphi','guided-limit','guided-in','guided-iz'].forEach(id=>$(id).oninput=()=>clearResult('guided-result'));
    $('motor-single').onclick=()=>{motorThreePhase=false;$('motor-voltage').value='230';setChipPair('motor-single','motor-three',true);clearResult('motor-result');};$('motor-three').onclick=()=>{motorThreePhase=true;$('motor-voltage').value='400';setChipPair('motor-single','motor-three',false);clearResult('motor-result');};
    $('calc-motor').onclick=calcMotor;$('calc-capacitor').onclick=()=>{const p=parseUtilityNumber('motor-cap-power');$('capacitor-result').textContent=Number.isFinite(p)&&p>0?`Stima indicativa: ${fmt(p*50,1)} µF`:'Inserisci una potenza valida.';};
    ['motor-power','motor-voltage','motor-cosphi','motor-efficiency'].forEach(id=>$(id).oninput=()=>clearResult('motor-result'));$('motor-cap-power').oninput=()=>clearResult('capacitor-result');
    const conversionLabels={area:['mm² → AWG','AWG → mm²'],length:['m → ft','ft → m'],voltage:['V efficaci → V di picco','V di picco → V efficaci'],power:['kW → CV','CV → kW'],temperature:['°C → °F','°F → °C'],diameter:['mm → pollici / PG','pollici → mm / PG']};
    const conversionDefaults={area:['2,5','14'],length:['10','32,8084'],voltage:['230','325,27'],power:['1','1,35962'],temperature:['20','68'],diameter:['20,4','1']};
    function updateConversionInputLabel(){if($('conversion-input-label'))$('conversion-input-label').textContent=$('conversion-kind').value==='diameter'?(conversionReverse?'Diametro (pollici)':'Diametro (mm)'):'Valore';}
    function updateConversion(){const kind=$('conversion-kind').value;conversionReverse=false;$('conversion-forward').textContent=conversionLabels[kind][0];$('conversion-reverse').textContent=conversionLabels[kind][1];setChipPair('conversion-forward','conversion-reverse',true);$('conversion-value').value=conversionDefaults[kind][0];updateConversionInputLabel();clearResult('conversion-result');}
    $('conversion-kind').onchange=updateConversion;$('conversion-forward').onclick=()=>{conversionReverse=false;setChipPair('conversion-forward','conversion-reverse',true);$('conversion-value').value=conversionDefaults[$('conversion-kind').value][0];updateConversionInputLabel();clearResult('conversion-result');};$('conversion-reverse').onclick=()=>{conversionReverse=true;setChipPair('conversion-forward','conversion-reverse',false);$('conversion-value').value=conversionDefaults[$('conversion-kind').value][1];updateConversionInputLabel();clearResult('conversion-result');};$('conversion-value').oninput=()=>clearResult('conversion-result');$('convert-value').onclick=convertValue;updateConversion();$('pinout-kind').onchange=renderPinout;
    $('photo-input').onchange=e=>addPhotos(Array.from(e.target.files||[]));
  }
  async function start(){bind();await loadDb();hours=remainingHoursForDate();updateHours();renderAll();window.addEventListener('online',()=>{renderCloudSyncStatus();if(cloudMembership?.status==='active')syncCloudNow(false);});window.addEventListener('offline',renderCloudSyncStatus);try{const invite=await CloudRegistro.consumeAuthLink();if(invite)showInviteSetup(invite.email,invite.type);else await showAccountLogin();}catch(error){await showAccountLogin(error.message,false);}if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('Service worker non disponibile',error));}
  start();
})();
