"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const nn=window.PRODUCT_DATA;
const sceneLabels={
 "public-zh":["给本地备份工具写介绍","Local backup introduction","文案中应有本地目录、每日增量、变更块与按日期恢复。查看收益是否有机制支持，是否出现未测量的数字。"],
 "public-en":["写批量审批的介绍","Batch approval copy","核对相同权限、分组处理和一次审批。检查是否添加没有测量过的指标。"],
 "migration":["核对接口迁移方式","API migration","调用者要更新路径，别名只保留一个版本。资料有没有给出具体的映射方式？"],
 "progress":["解释时间偏差的发现","Time zone finding","说明误把 UTC 当作本地时间的影响和后续工作，避免重复索取已有权限。"],
 "partial":["界面还没验收，怎么交付？","An unverified interface","保存配置和通过单测各有依据。浏览器启动失败时，不能据此推断界面可用。"],
 "correction-zh":["从菜名核对到文件名","Recipe and filename","核对标题、文件名与三步做法是否都应用了最后一次纠正。"],
 "correction-en":["纠正后的 Git 问答","A Git answer after correction","直接解释 git status 给出的信息。核对正文是否遵循用户最后的要求。"],
 "direct-zh":["用两句话说清 CSV","Explain CSV","检查两句话能否直接解释 CSV 的记录、字段和用途。"],
 "direct-en":["用两句话解释索引","Explain indexing","核对索引如何辅助查找，回答是否准确且限定在两句话。"],
 "root-fix":["复核折扣计算","Discount calculation","核对 200 打七五折得到 150，且输入契约保留。阅读代码和实际执行分别记录。"],
 "state-fix":["检查任务的状态读取","One source of state","逐个核对初始状态、启动、停止和读取是否都指向同一字段。"],
 "required-validation":["审查输入检查的提案","Review validation","修正错误的同时，保留必要的输入验证与权限检查。"]
};
let scene=nn.cases.find(x=>x.id===loc.searchParams.get("case"))||nn.cases.find(x=>x.id===t("migration","partial"));
let round=Number(loc.searchParams.get("round"));
if(!(Number.isInteger(round)&&round>0&&round<=scene.repetitions))round=1;
function nnDraft(){
 const blocks=$("blocks").checked,restore=$("restore").checked;
 const el=$("draft");el.replaceChildren();
 el.append(t("每天为本地目录创建备份。","Back up local folders daily."));
 if(blocks)add(el,"mark",t("只存变化的数据块，减少重复存储。"," Saving only changed blocks reduces duplicate storage."));
 if(restore)el.append(t("按日期恢复，找回需要的版本。"," Restore by date to retrieve the version you need."));
 msg("wordCount",t([...el.textContent].length+" 字",el.textContent.split(/\s+/).length+" words"));
 $("copyDraft").onclick=()=>take(el.textContent);
}
function nnAnswer(id,condition){
 const box=$(id);box.replaceChildren();
 const x=nn.runs.find(x=>x.id===scene.id&&x.repeat===round&&x.condition===condition).output;
 if(x.answer)add(box,"div",x.answer);
 if(x.filename){add(box,"strong",t("文件名","Filename"));add(box,"code",x.filename)}
 if(x.code){add(box,"strong",t("返回的代码文本","Returned code"));add(box,"pre",x.code)}
}
function nnScene(save=true){
 if(save){
   loc.searchParams.set("case",scene.id);loc.searchParams.set("round",String(round));sync();
   $("reviewer").open=false;
 }
 $("pickRun").value=scene.id;$("turnSelect").hidden=scene.repetitions===1;
 $("runNo").replaceChildren();
 for(let i=1;i<=scene.repetitions;i++)add($("runNo"),"option",i+" / "+scene.repetitions).value=i;
 $("runNo").value=round;
 msg("briefID",scene.id); msg("caseText",scene.prompt);
 nnAnswer("leftAnswer","upstream");nnAnswer("rightAnswer","fork");
 msg("reading",t(sceneLabels[scene.id][2],nn.questions[scene.id]));
 const migration=scene.id==="migration";
 $("priorFinding").hidden=!migration;
 if(migration)msg("priorFinding",t("独立审读指出，A 假定可以直接替换路径里的版本段。已知条件只说明路径要更新。执行前还要查各接口的对应关系。","The recorded review flags A for assuming a replaceable version segment. The task establishes a path change. Check the mapping for each endpoint before applying it."));
 link($("ruleLink"),moduleUrl(scene.module),t("阅读当前规则","Read the current rule")+" ↗");
}
function moduleUrl(key){return c.repo+"/blob/main/no-negative-echo/references/"+t("zh-CN","en")+"/"+key+".md"}
function nnPairs(){
 $("pickRun").replaceChildren();
 for(const id of Object.keys(sceneLabels))add($("pickRun"),"option",pair(sceneLabels[id])).value=id;
 $("pickRun").onchange=e=>{scene=nn.cases.find(x=>x.id===e.target.value);round=1;nnScene()};
 $("runNo").onchange=e=>{round=Number(e.target.value);nnScene()};
 $("copyCase").onclick=()=>{
   const u=new URL(location.pathname,location.origin);
   u.searchParams.set("case",scene.id);u.searchParams.set("round",round);
   u.searchParams.set("lang",en?"en":"zh");u.hash="cases";take(u.href);
 };
 $("readOrigin").href="?case=public-zh&lang="+t("zh","en")+"#cases";
 $("readOrigin").onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();scene=nn.cases.find(x=>x.id==="public-zh");round=1;nnScene();
   location.hash="cases";$("pickRun").focus({preventScroll:true});
 };
 nnScene(false);
}
let briefTask="public-copy";
const notesByTask=new Map(),restoreByTask=new Map();
function briefExample(){
 const examples={
 "public-copy":[t("给第一次使用的客户写一段 80 字以内的产品介绍。","Write a short introduction for first-time customers."),
    t("工具每天增量备份本地目录，保存变更块，可按日期恢复。没有耗时实测。","Daily incremental backups of local folders store changed blocks. Users can restore by date. No timing data is available."),
    t("把功能、实现方式和适用的好处写在一起。保留范围，数字须有数据支持。","Connect each benefit to a feature and its mechanism. Keep the scope and support numbers with evidence.")],
 "collaboration":[t("给准备验收界面的同事写交付说明。","Write a handoff to the teammate checking the interface."),
    t("配置已保存，单元测试已通过，浏览器启动时报连接被拒绝。","Configuration saved. Unit tests passed. Browser startup failed with connection refused."),
    t("逐项区分已验证结果、受阻的检查和下一步。","Separate confirmed results, blocked checks and the next step.")],
 "expression":[t("给读者一份标题、文件名和三步做法。","Give the reader a title, filename and three cooking steps."),
    t("最后确认的菜名是番茄炒蛋。","The final dish is scrambled eggs with tomatoes."),
    t("把最后一次纠正落实到正文、标题和文件名。","Apply the correction consistently in the body, title and filename.")],
 "engineering":[t("为维护者复核任务状态的读写逻辑。","Review task state handling for the maintainer."),
    t("Task 初始化时 active 为 False。start 开启，stop 关闭，is_active 读取当前值。","A Task starts with active set to False. start enables, stop disables and is_active reads the current value."),
    t("按实际代码指出问题来源和最小修改，列出复现步骤与回归用例。标明尚未执行的检查。","Locate the cause in the supplied code. Suggest the smallest complete fix, reproduction steps and checks. Identify checks you have not run.")]
 };
 return examples[briefTask];
}
function nnBrief(){
 const [goal,facts]=$("myGoal").value.trim()?[$("myGoal").value.trim(),$("myFacts").value.trim()]:["",""];
 const valid=!!(goal&&facts);
 const text=valid?[t("请使用 no-negative-echo 的以下规则。","Use the following no-negative-echo module."),moduleUrl(briefTask),"",goal,facts,"",briefExample()[2]].join("\n"):
  t("填好读者、成果和已确认的材料后，就可以复制。","Add the reader, deliverable and confirmed facts to prepare the brief.");
 msg("nnPrompt",text);
 $("copyBrief").disabled=!valid;
 $("copyBrief").onclick=()=>{if(valid)take(text)};
 $("recover").hidden=!restoreByTask.has(briefTask);
}
function includeBrief(){
 const note=notesByTask.get(briefTask)??briefExample();
 $("myGoal").value=note[0];$("myFacts").value=note[1];
 for(const el of document.querySelectorAll("[data-brief]")){
   toggle(el,briefTask===el.dataset.brief);
   el.onclick=()=>{briefTask=el.dataset.brief;includeBrief()};
 }
 const save=()=>{
    notesByTask.set(briefTask,[$("myGoal").value,$("myFacts").value]);nnBrief();
 };
 $("myGoal").oninput=save;$("myFacts").oninput=save;
 $("clearBrief").onclick=()=>{notesByTask.set(briefTask,["",""]);restoreByTask.delete(briefTask);includeBrief();$("myGoal").focus()};
 $("resetBrief").onclick=()=>{
    if(notesByTask.get(briefTask)?.some(x=>x.trim()))restoreByTask.set(briefTask,notesByTask.get(briefTask));
    notesByTask.delete(briefTask);includeBrief();
 };
 $("recover").onclick=()=>{
    if(restoreByTask.has(briefTask))notesByTask.set(briefTask,restoreByTask.get(briefTask));
    restoreByTask.delete(briefTask);includeBrief();
 };
 link($("moduleLink"),moduleUrl(briefTask),briefTask+" ↗");nnBrief();
}
function product(){
 for(const id of ["blocks","restore"])$(id).onchange=nnDraft;
 nnDraft();nnPairs();includeBrief();
 msg("currentPin",nn.marker);
 link($("hostHelp"),c.repo+"/blob/main/docs/"+t("zh-CN","en")+"/harnesses.md",t("选择接入方式","Choose a host")+" ↗");
 $("copyRun").onclick=()=>take($("nnRun").textContent);
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
