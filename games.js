const Arcade=(()=>{
const games=[
 ['Human vs AI','Detect','Pick the AI-written line in each pair.'],
 ['Catch the Hallucination','Verify','Spot the claim the evidence can’t support.'],
 ['Build Your Own AI Agent','Design','Assemble a workflow and trace a request.'],
 ['Production is down!','Respond','Triage six simulated incidents.'],
 ['Prompt Engineering Challenge','Write','Turn a vague request into a usable prompt.'],
 ['Beat the AI','Trivia','Race a simulated rival across five topics.'],
 ['AI Cost Optimizer','Budget','Cut a $100,000 bill while keeping quality high.'],
 ['Hire Me Simulator','Recruit','Find a project that fits your team.'],
 ['Hidden perks','Explore','Coffee, code and a secret theme.'],
 ['Interactive Terminal','Console','Try a command. No shell access needed.']
]
const key='jeevitha.play.v1',blank=()=>({best:{},badges:[],cups:0,history:{},runs:{},sound:false,visited:[]})
let state=blank(),active=0,timer,serial=0,ctx,storage=true
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{storage=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storage=false}
 $('#progress').textContent=Object.keys(state.best).length+' / 10 complete · '+state.badges.length+' badges'+(storage?'':' · This session only')
 $('#sound').textContent=state.sound?'Sound on':'Sound off'
 $('#sound').setAttribute('aria-pressed',String(state.sound))}
function badge(b){if(!state.badges.includes(b))state.badges.push(b);save()}
function ping(){if(!state.sound)return
 try{ctx??=new AudioContext();ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain();o.connect(g).connect(ctx.destination);o.frequency.value=660;o.frequency.setValueAtTime(880,ctx.currentTime+.09);g.gain.value=.045;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.3);o.start();o.stop(ctx.currentTime+.31)}catch{}}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function celebrate(){ping();if(reduce()||!Element.prototype.animate)return
 for(let n=0;n<28;n++){let dot=document.createElement('span');dot.className='spark';dot.style.cssText='left:'+Math.random()*98+'%;background:'+['#75efd4','#aa8aff','#ffbf72'][n%3];dialog.append(dot);let animation=dot.animate([{transform:'translateY(-20px)'},{transform:'translateY(70vh) rotate(300deg)',opacity:0}],800+Math.random()*900);animation.onfinish=()=>dot.remove()}}
function complete(score,b){
 let i=active
 state.best[i]=Math.max(state.best[i]??0,score)
 state.history[i]=[score,...(state.history[i]||[])].sort((a,b)=>b-a).slice(0,3)
 delete state.runs[i];badge(b);if(Object.keys(state.best).length===10)badge('Full stack finisher')
 celebrate()
}
const button=(s,fn,cls='outline')=>btn(s,'Arcade.'+fn,cls),primary=(s,fn)=>button(s,fn,'primary'),hint=s=>'<p class="gamehint">'+s+'</p>',meter=(v,label,over=false)=>'<div class="track" role="meter" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.min(100,Math.max(0,v))+'"><span class="'+(over?'over':'')+'" style="width:'+Math.min(100,Math.max(0,v))+'%"></span></div>'
const again=()=>actions(primary('Play again','play('+active+',true)')+button('Achievements','board()')+button('All games','home()'))
function stop(){clearInterval(timer);serial++}
dialog.addEventListener('close',stop)
function home(){stop();dialog.close();$('#play').scrollIntoView()}
function panel(content,title=games[active][0]){
 stop();openBox(title,'<div class="gline">'+button('All games','home()','')+button('My achievements','board()','')+button('Restart','play('+active+',true)','')+'</div><div class="gbody">'+content+'</div>','AI Playground · '+games[active][1])
}
function board(){
 stop();openBox('My achievements',para('Your top three results on this device. Each scored challenge is worth 100 points.')+games.map(([t],i)=>btn('<span>'+t+'</span><span>'+(state.history[i]?.join(' · ')??(state.runs[i]?'Resume':'Play'))+'</span>','Arcade.play('+i+')','row')).join('')+'<h3>Badges</h3>'+para(state.badges.join(' · ')||'Complete a game to earn your first badge.')+hint('Coffees brewed · '+state.cups+' · '+(storage?'Saved in this browser':'Session only'))+actions(button('All games','home()')+button('Reset progress','reset()')),'AI Playground')}
function reset(){if(confirm('Erase all game scores, badges and unfinished rounds on this device?')){state=blank();save();board()}}
function play(i,fresh=false){
 active=i;if(fresh){delete state.runs[i];save()}
 if([0,1,3,5].includes(i))return quizStart(i)
 ;({2:builder,4:promptGame,6:budget,7:hire,8:perks,9:terminal})[i]()
}
$('#tiles').innerHTML=[0,1,2,4,5,6,9].map(i=>{let [name,tag,desc]=games[i];return button('<small>'+tag+'</small><b>'+name+'</b><span>'+desc+'</span>','play('+i+')','tile')}).join('')
$('#sound').onclick=()=>{state.sound=!state.sound;save();ping()}
$('#record').onclick=board
$('#bot').onclick=()=>{badge('Pico’s friend');play(8)}
save()
if('IntersectionObserver' in window){
 let watch=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting&&!state.visited.includes(e.target.id)){state.visited.push(e.target.id);if(state.visited.length===6){badge('Portfolio explorer');$('#progress').textContent+=' · Portfolio explorer unlocked'}else save()}},{threshold:.08})
 for(let id of ['hero','work','play','labs','writing','about'])watch.observe($('#'+id))
}
const human=[
 ['Give me more catchy headlines','Suggest catchy alternatives for my homepage headline.','A short conversational instruction gave the model room to explore.'],
 ['Did you add interactive games in the prompt ?','Does the prompt include interactive games?','Both versions ask about the same feature. Punctuation alone tells you very little.'],
 ['I will provide GitHub links later','I’ll share my GitHub links later','Both mention future plans. A model can imitate informal phrasing too.'],
 ['I will provide a picture, you create a headshot for professional way.','I will provide a picture, can you make it a professional headshot?','Both versions request the same edit. A model can adapt its grammar to the author.'],
 ['First give me a prompt for that','First give me a prompt for this','One changed word is enough to create a new sample. Style cannot establish who wrote a prompt.']
]
const claims=[
 ['The pilot processed 40 tickets. Eight needed review.','The team resolved all 40 tickets.','The pilot processed 40 tickets.','Eight needed review.','Processing does not establish resolution.'],
 ['Median latency fell from 4 s to 3 s. No tail measurements were recorded.','p95 latency fell by 25%.','The median fell by one second.','Median latency fell by 25%.','A median says nothing definite about the slowest 5% of requests.'],
 ['The agent searched two runbooks and proposed a restart. Approval is pending.','The service was restarted.','Two runbooks were searched.','Approval is pending.','A proposal is different from an executed action.'],
 ['The sample has 80 orders. Of 20 flagged orders, 15 had missing receipts.','75% of all orders lacked receipts.','A quarter of orders were flagged.','15 flagged orders lacked receipts.','75% refers to the flagged subset. The other 60 orders are unspecified.'],
 ['A test used one prompt, two models and 50 synthetic cases. Model B won 31 cases.','Model B will beat A on live traffic.','Two models were tested.','B won most sample cases.','Synthetic wins do not guarantee future production behavior.']
]
const incidents=[
 ['API latency doubled just after a release. Errors affect only the new version.','Pause rollout and shift traffic to the healthy version.','Scale both versions immediately.','Raise every timeout.','Limit the impact first, then compare traces across versions.'],
 ['The model endpoint is timing out. Retries have tripled the queue.','Cap retries, open a circuit breaker and show a safe fallback.','Send every retry immediately.','Increase the queue without limiting requests.','Unbounded retries amplify a dependency failure.'],
 ['Pods are restarting with OOMKilled events after a memory-heavy change.','Move traffic to healthy pods, roll back and inspect memory usage.','Delete the alerts.','Keep restarting affected pods.','The termination reason points to memory pressure. Restarting alone repeats the failure.'],
 ['Token spend jumped after a prompt change while request volume stayed flat.','Inspect tokens per request and revert the expensive change.','Increase the spending limit.','Disable cost reporting.','Separate request volume from input and output size.'],
 ['Database connections are exhausted. Traces show idle transactions piling up.','Throttle new work and investigate connection leaks.','Give every replica a much larger pool.','Retry all writes in parallel.','Reduce pressure before changing capacity. Bigger pools can overwhelm the database.'],
 ['A support agent invents a refund policy absent from the approved documents.','Hold unsupported answers, route to review and test retrieval.','Increase creativity.','Remove the citation requirement.','Keep the user safe while you locate the missing or misused evidence.']
]
const trivia=[
 ['Which step in RAG selects relevant passages?','Retrieval','Tokenization','Decoding','Retrieval finds evidence before the answer is generated.'],
 ['Which Python type stores unique elements?','set','list','tuple','A set removes duplicates.'],
 ['What lets a service add replicas as load grows?','Horizontal scaling','Vertical scaling','Data encryption','Horizontal scaling adds instances.'],
 ['Which design helps prevent duplicate orders on retry?','Idempotency keys','Higher timeout','Extra cache capacity','A stable key lets a service recognize an already processed request.'],
 ['What checks whether a change broke existing behavior?','Regression test','Formatting check','Load balancer','A regression test compares behavior against a known expectation.'],
 ['Recall rises but precision falls. What is a possible cause?','Lowering the positive threshold','Deleting all predictions','Adding unrelated logging','Accepting more cases can add true and false positives.'],
 ['Which Python operation can block the event loop in an async function?','time.sleep(2)','await asyncio.sleep(2)','Creating a coroutine object','A synchronous sleep blocks the event-loop thread.'],
 ['Which signal best captures the slowest 1% boundary?','p99 latency','Mean latency','p50 latency','p99 is a tail percentile.'],
 ['Which pattern ties a database update to eventual event delivery?','Transactional outbox','Round-robin routing','Sticky sessions','Write the event in the same transaction and publish it later with deduplication.'],
 ['What stops an old lease holder from committing stale writes after a pause?','A fencing token checked by storage','A longer client timeout','A random request delay','Storage rejects writes with an older generation number.']
]
let run,bank
function quizStart(i){
 if(state.runs[i]){run=state.runs[i];return round()}
 let desc=['Identify the AI-written alternative in five pairs. The human lines come from Jeevitha’s own prompts, used here with their original wording. This is a guessing game, not an authorship detector.','Find the unsupported claim in each of five fictional reports.','', 'Choose the safest first response to six simulated incidents. Each timed round lasts 25 seconds.','', 'Five questions across AI, Python, cloud, architecture and testing. The computer plays a preset benchmark of three or four correct answers. Beat its score to win.'][i]
 panel(para(desc)+actions(i===5?primary('Standard','begin(0)')+button('Expert','begin(1)'):i===3?primary('Start timer','begin(0)')+button('Untimed','begin(1)'):primary('Start challenge','begin(0)')))
}
function begin(mode){run={mode,n:0,correct:0,streak:0,longest:0};state.runs[active]=run;round()}
function round(){
 bank=active===0?human:active===1?claims:active===3?incidents:trivia.slice(run.mode*5,run.mode*5+5)
 const row=bank[run.n],choices=active===0?row.slice(0,2):row.slice(1,-1)
 if(!run.order){run.order=choices.map((_,i)=>i);for(let k=choices.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[run.order[k],run.order[j]]=[run.order[j],run.order[k]]}}
 let timed=active===3&&!run.mode
 if(timed&&!run.deadline)run.deadline=Date.now()+25000
 save()
 let question=active===0?'Which line was written by AI?':active===1?'Which claim is unsupported?':row[0]
 panel('<div class="gline"><span>Round '+(run.n+1)+' of '+bank.length+'</span><span id="clock">'+(timed?'25s':run.correct+' correct · Streak '+run.streak)+'</span></div>'+meter(100*(run.n+1)/bank.length,'Round progress')+'<h3>'+question+'</h3>'+(active===1?'<blockquote>'+row[0]+'</blockquote>':'')+run.order.map(k=>button(choices[k],'answer('+k+')','outline pick')).join('')+'<div id="feedback" aria-live="polite"></div>')
 if(run.choice!==undefined)return feedback()
 if(timed){let tick=()=>{if(!dialog.open||!$('#clock'))return stop();let t=Math.ceil((run.deadline-Date.now())/1000);$('#clock').textContent=Math.max(0,t)+'s';if(t<=0)answer(-1)};timer=setInterval(tick,200);tick()}
}
function answer(k){
 if(run.choice!==undefined)return
 stop();if(run.deadline&&Date.now()>=run.deadline)k=-1
 run.choice=k
 if(k===(active===0?1:0)){run.correct++;run.streak++;run.longest=Math.max(run.streak,run.longest);ping()}else run.streak=0
 save();feedback()
}
function feedback(){
 let correct=active===0?1:0,ok=run.choice===correct
 article.querySelectorAll('.pick').forEach((b,i)=>{b.disabled=true;let k=run.order[i];if(k===correct){b.classList.add('yes');b.prepend('Correct choice · ')}else if(run.choice===k){b.classList.add('no');b.prepend('Your choice · ')}})
 $('#feedback').innerHTML='<b>'+(ok?'Correct!':run.choice===-1?'Time’s up.':'Not quite.')+'</b>'+para(bank[run.n].at(-1))+primary(run.n===bank.length-1?'See score':'Next round','next()')
 $('#feedback button').focus()
}
function next(){
 if(++run.n<bank.length){delete run.choice;delete run.order;delete run.deadline;return round()}
 const score=Math.round(100*run.correct/bank.length),cpu=3+run.mode
 complete(score,(['Prompt detective','Evidence checker','','On call','','Quiz player'])[active])
 if(score===100)badge('Perfect round')
 if(active===5&&run.correct>cpu)badge('Beat the AI')
 panel('<h3>'+score+' / 100</h3>'+meter(score,'Final score')+para(run.correct+' correct out of '+bank.length+' · Longest streak '+run.longest)+para(active===5?'Simulated rival scored '+cpu+'/5. '+(run.correct>cpu?'You win!':run.correct===cpu?'A draw.':'The rival wins this round.'):active===0?'The real win is knowing when to check the source.':active===3?'Your pager is officially off duty.':'The evidence has spoken.')+again())
}
const parts=['Orchestrator','Memory','RAG','MCP tools','LLM','Validation','Guardrails','Vector database']
let pipeline=[]
function builder(){
 pipeline=state.runs[2]?.path?.slice()||[]
 panel(para('Build a support agent that answers “When can I return a jacket?” from a fictional policy. Drag tools into the workflow or tap to add them. Tap an added step to remove it.')+hint('Start with the orchestrator. Retrieve evidence before drafting. Validate the draft before the final guardrail.')+'<div class="actions" id="parts"></div><small>Workflow</small><div class="actions" id="rail"></div>'+actions(primary('Run agent','trace()')+button('Clear','play(2,true)'))+'<output id="trace" aria-live="polite"></output>')
 const rail=$('#rail')
 rail.ondragover=e=>e.preventDefault()
 rail.ondrop=e=>{e.preventDefault();let v=e.dataTransfer.getData('text/plain');if(!/^[0-7]$/.test(v))return
 const at=e.target.closest('button')?.dataset.part
 move(+v,at===undefined?null:+at)}
 draw()
}
function draw(){
 $('#parts').innerHTML=parts.map((p,i)=>pipeline.includes(i)?'':button('+ '+p,'move('+i+')')).join('')
 $('#rail').innerHTML=pipeline.map((k,i)=>button((i+1)+' · '+parts[k]+' ×','remove('+k+')')).join('')||'Drop components here'
 for(let b of article.querySelectorAll('#parts button,#rail button')){
 let k=parts.findIndex(n=>b.textContent.includes(n));b.dataset.part=k;b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',k)}
}
function change(){stop();state.runs[2]={path:pipeline.slice()};save();$('#trace').textContent='';$('#trace').nextElementSibling?.remove();article.querySelector('.primary').disabled=false;draw()}
function move(k,before=null){if(k===before)return;pipeline=pipeline.filter(x=>x!==k);pipeline.splice(before===null?pipeline.length:pipeline.indexOf(before),0,k);change()}
function remove(k){pipeline=pipeline.filter(x=>x!==k);change()}
async function trace(){
 stop();let id=serial,out=$('#trace'),steps=$('#rail').querySelectorAll('button')
 out.textContent='Simulated trace\n'
 let evidence=false,draft=false,valid=false,safe=false
 for(let [n,k] of pipeline.entries()){
 steps.forEach((b,j)=>b.classList.toggle('active',n===j))
 if(!reduce())await new Promise(r=>setTimeout(r,420))
 if(id!==serial||!out.isConnected)return
 let msg='',error=''
 if(!n&&k!==0)error='Start with the orchestrator.'
 else if(safe)error='Move guardrails to the end.'
 else if(draft&&k!==5&&k!==6)error='Gather context before drafting.'
 else if(k===0)msg='Plan a policy lookup.'
 else if(k===1)msg='Recall the item category, outerwear.'
 else if(k===7)msg='Select the current policy index.'
 else if(k===2||k===3){evidence=true;msg=k===2?'Retrieve policy R7 · 30 days.':'Read policy R7 through a simulated tool · 30 days.'}
 else if(k===4){if(!evidence)error='Add RAG or MCP tools before the LLM.';else{draft=true;msg='Draft a 30-day answer.'}}
 else if(k===5){if(!draft)error='Generate a draft first.';else{valid=true;msg='30 days matches R7.'}}
 else if(!valid)error='Validate the draft before release.'
 else{safe=true;msg='No personal data in the answer.'}
 out.textContent+=parts[k]+' · '+(error||msg)+'\n';if(error)return
 }
 if(!safe){out.textContent+='Still needed · '+(!pipeline.length?'Orchestrator':!evidence?'RAG or MCP tools':!draft?'LLM':!valid?'Validation':'Guardrails');return}
 complete(100,'Agent architect');out.textContent+='Released · You can return the jacket within 30 days under policy R7.'
 out.insertAdjacentHTML('afterend',again());article.querySelector('.primary').disabled=true
}
function promptGame(){
 panel(para('Rewrite “Summarize this.” for an on-call engineer reviewing incident logs. Give the model a format, a limit and a rule for missing evidence.')+hint('Five local keyword checks, 20 points each. This exercise measures prompt structure, not model accuracy.')+area('Your prompt','draft','Summarize this.')+primary('Review prompt','grade()')+'<div id="review" aria-live="polite"></div>')
 $('#draft').value=state.runs[4]?.draft||'Summarize this.'
 $('#draft').oninput=e=>{article.querySelector('.primary').disabled=false;state.runs[4]={draft:e.target.value};save();$('#review').replaceChildren()}
}
function grade(){
 let q=val('draft')
 let rubric=[[/summari[sz]e|extract|identify|analy[sz]e|list|explain/i,'State the action, such as summarize.'],[/on.call|engineer|responder|sre/i,'Name the on-call audience.'],[/incident|log[s ]|alerts|timeline/i,'Describe the incident evidence.'],[/bullet|table|json|paragraph|markdown/i,'Specify a format, such as bullets.'],[/(?=.*(\d|three|two|five|one))(?=.*(unknown|missing|insufficient|do not invent|don.t guess|unavailable|only use|only the))/is,'Set a numeric limit and a rule for unknown facts.']]
 let score=rubric.filter(([re])=>re.test(q)).length*20
 $('#review').innerHTML='<h3>'+score+' / 100</h3>'+meter(score,'Prompt score')+rubric.map(([re,t])=>para((re.test(q)?'✓ ':'Try this · ')+t)).join('')+(score===100?again():hint('Edit your prompt and check it again.'))
 if(score===100){complete(score,'Prompt designer');article.querySelector('.primary').disabled=true}

}
const money=n=>'$'+Math.round(n).toLocaleString('en-US')
let costScore
function budget(){
 panel(para('Bring a $100,000 monthly bill down to $60,000 or less. Keep the quality index at 90 or above.')+hint('Illustrative model only. The base bill is $20,000 fixed, $60,000 generation and $20,000 retrieval.')+
 ['Small-model routing','Cache hit rate','Token limit reduction','Retrieval pruning'].map((t,i)=>'<label>'+t+' · <b id="v'+i+'"></b><input type="range" min="0" max="'+[100,80,80,80][i]+'" step="5" id="s'+i+'" value="0"></label>').join('')+'<div id="bill" aria-live="polite"></div>'+primary('Submit plan','submitPlan()')+'<div id="plan"></div>')
 for(let i=0;i<4;i++){let slider=$('#s'+i);slider.value=state.runs[6]?.values[i]||0;slider.oninput=estimate}
 estimate()
}
function estimate(){
 let values=[0,1,2,3].map(i=>+val('s'+i));values.forEach((n,i)=>$('#v'+i).textContent=n+'%')
 state.runs[6]={values};save()
 let [m,c,t,r]=values.map(v=>v/100)
 let bill=Math.round(20000+(1-c)*(60000*(1-.6*m)*(1-t)+20000*(1-r)))
 let quality=Math.round(100-17*m*m-14*c*c-32*t*t-25*r*r)
 costScore=bill<=60000&&quality>=90?100:0
 $('#bill').innerHTML='<b>Monthly bill · '+money(bill)+'</b>'+meter(bill/1000,'Percent of initial spend',bill>60000)+'<b>Quality · '+quality+'/100</b>'+meter(quality,'Quality score',quality<90)+para('Savings · '+money(100000-bill))+hint(quality<90?'Heavy cuts lose context, and cached answers can go stale. Spread reductions across several controls.':bill>60000?'Try caching repeated requests and routing simpler tasks to smaller models.':'Both targets met. Submit your plan.')
 $('#plan').replaceChildren();article.querySelector('.primary').disabled=false
}
function submitPlan(){if(!costScore){$('#plan').innerHTML=para('Keep tuning until both targets are met.');return}
 complete(100,'Budget keeper');$('#plan').innerHTML='<h3>Plan approved</h3>'+again();article.querySelector('.primary').disabled=true}
const problems=[
 ['Our AI keeps hallucinating.',2,'Compare each claim with its source and hold unsupported answers for review.'],
 ['Our cloud bills are terrifying.',5,'Trace token spend to the costly step, then compare caching and smaller models on the same examples.'],
 ['Our application is down again.',1,'Retrieve the relevant runbook and give the on-call engineer a recovery proposal to approve.'],
 ['Our chatbot needs therapy.',3,'Inspect the retrieved passages first. Even a good model struggles with the wrong documents.'],
 ['We need someone who can actually ship AI.',0,'Connect versioned source material to explicit checks and a separately deployed validator.']]
function hire(){
 panel(para('What’s keeping your team busy? Choose as many as you like.')+problems.concat([['All of the above.']]).map(([t],i)=>'<label><input type="checkbox" id="issue'+i+'">'+t+'</label>').join('')+primary('Find my match','match()')+'<div id="fit" aria-live="polite"></div>')
 const boxes=[...article.querySelectorAll('input')]
 boxes.forEach((b,i)=>b.onchange=()=>{if(i===5)boxes.forEach(x=>x.checked=b.checked);boxes[5].checked=boxes.slice(0,5).every(x=>x.checked);$('#fit').replaceChildren()})
}
function match(){
 let picks=problems.filter((_,i)=>$('#issue'+i).checked)
 if(!picks.length){$('#fit').textContent='Select at least one challenge.';return}
 complete(100,'Talent scout')
 $('#fit').innerHTML='<h3>Your project matches</h3>'+picks.map(([,j,t])=>para(t)+btn(projects[j][1],'project('+j+')','row')).join('')+'<div class="result"><small>Playful hiring verdict</small><h3>One critical issue remaining</h3>You haven’t hired Jeevitha yet.</div>'+actions(btn('Fix this issue · Request an interview','contact()','primary')+button('Try again','play(7,true)'))+hint('Opens the contact form so you can suggest a meeting time.')
 $('#fit').scrollIntoView({block:'nearest'})
}
function perks(){
 panel('<h3>Hi, I’m Pico.</h3>'+para('I inspect code, count coffees and occasionally hide things in the terminal. Try “midnight” or “sudo hire jeevitha”.')+actions(button('Brew coffee','coffee()')+button('Open terminal','play(9)'))+'<output id="cups">Coffees brewed · '+state.cups+'</output><h3>Debug the release</h3>'+para('The validator should approve exactly four checks. Choose the missing Python operator.')+'<pre>def approved(checks):\n    return checks __ 4</pre>'+actions(['=','>=','==','!='].map((s,i)=>button(s,'debug('+i+')')).join(''))+'<div id="fix" aria-live="polite"></div>')
}
function coffee(){state.cups++;badge('Coffee break');ping();if($('#cups'))$('#cups').textContent='Coffees brewed · '+state.cups+' · '+['Deploying caffeine…','Compiling beans…','Espresso tests passed.'][state.cups%3]}
function debug(i){
 if(i!==2){$('#fix').textContent=['A single equals sign assigns a value.','Five checks would also pass.','','This rejects exactly four checks.'][i];return}
 complete(100,'Bug catcher');$('#fix').innerHTML=para('Tests passed. 3 fails, 4 passes, 5 fails. Pico approves.')+again();$('#fix').previousElementSibling.querySelectorAll('button').forEach(b=>b.disabled=true)
}
function terminal(){
 panel(hint('A playful local simulation. No commands run on your computer.')+'<pre id="screen" role="log">Jeevitha OS · ready\nType help for commands.</pre><form id="consoleForm"><label>Command<input id="cmd" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" placeholder="sudo hire jeevitha"></label><button class="primary">Run command</button></form><div id="cmdActions"></div>'+actions(['help','why-hire-me','coffee','sudo hire jeevitha'].map((t,i)=>button(t,'shortcut('+i+')')).join('')))
 $('#consoleForm').onsubmit=e=>{e.preventDefault();command(val('cmd'))}
}
function shortcut(i){command(['help','why-hire-me','coffee','sudo hire jeevitha'][i])}
function command(input){
 let c=input.trim().toLowerCase().replace(/\s+/g,' '),screen=$('#screen')
 $('#cmd').value='';$('#cmdActions').replaceChildren()
 let commands={'whoami':'Jeevitha Nallabothula · AI Engineer · Raleigh, NC',skills:skills.join('\n').replaceAll('|',' · '),experience:career.map(r=>r.join(' · ')).join('\n'),projects:projects.map(p=>p[1]).concat(["GitHub · Runbook Reverse Engineer","GitHub · DawnDusk"]).join('\n'),certifications:'AWS Certified Developer – Associate · Azure Developer Associate',contact:'jeevsnalla2603@gmail.com','why-hire-me':'I build AI workflows, test the evidence and trace what happens in production. Even my AI agent recommends hiring me.'}
 let text=Object.hasOwn(commands,c)?commands[c]:'Unknown command. Try help.'
 if(c==='help')text=Object.keys(commands).join(' · ')+' · coffee · sudo hire jeevitha · clear'
 if(c==='clear'){screen.textContent='';return}
 if(c==='coffee'){coffee();text='Brewing coffee #'+state.cups+'. Latency reduced. Probably.'}
 if(c==='midnight'){if(document.documentElement.classList.contains('light'))$('#theme').click();badge('Night owl');if(!reduce()&&dialog.animate)dialog.animate([{boxShadow:'0 0 0 transparent'},{boxShadow:'0 0 90px #65eed4'},{boxShadow:'0 0 0 transparent'}],1200);text='Midnight mode unlocked. Even the bugs are asleep.'}
 if(c==='sudo hire jeevitha'){
 text='Checking candidate dependencies…\nVerifying engineering excellence…\nRunning cultural fit assessment…\nDetecting excessive curiosity…\nAll checks passed.\nRecommended action · Schedule an interview.'
 complete(100,'Terminal wizard')
 }
 if(c==='contact'||c==='sudo hire jeevitha')$('#cmdActions').innerHTML=actions(btn('Request an interview','contact()','primary')+button('Replay','play(9,true)'))
 screen.textContent=(screen.textContent+'\n$ '+c+'\n'+text).slice(-5000);screen.scrollTop=screen.scrollHeight
}
document.addEventListener('keydown',e=>{if(e.key==='~'&&!dialog.open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();badge('Secret console');play(9)}})
return {play,home,board,reset,begin,answer,next,move,remove,trace,grade,submitPlan,match,coffee,debug,shortcut}
})()
