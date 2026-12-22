/* Tools I recommend: the words for each tool (2026-12-22). tools/make-tool-pages.py reads T from here to build src/tools/<id>.html.
   The pop-up below is no longer used by the home page (rows link to the pages); kept for any element with data-tool.
   Any element with data-tool="<id>" opens it. Three steps: About → Set up → First prompt.
   Facts come from each repo's own README, checked on GitHub on 2026-12-22 (stars, licence, install).
   ?tool=<id> in the address opens one straight away. Same brutal look as resume.js and biz-pop.js. */
(function(){
  var CHECKED='Dec 2026';
  var T={
    'ui-ux-pro-max':{
      name:'UI UX Pro Max', kind:'Skill', by:'NextLevelBuilder', repo:'nextlevelbuilder/ui-ux-pro-max-skill', license:'MIT', stars:'167k',
      what:'A design brain for your agent: UI styles, colour palettes, font pairs and UX rules, so it stops guessing what looks good.',
      when:['You start a new product or screen and need a visual direction.','You want options to pick from, not one generic look.'],
      setup:[
        {t:'Inside Claude Code, run these two lines:',code:'/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill\n/plugin install ui-ux-pro-max@ui-ux-pro-max-skill'},
        {t:'Using Cursor, Windsurf or another agent? Run this in your project folder instead (change cursor to your tool):',code:'npm install -g ui-ux-pro-max-cli\nuipro init --ai cursor'},
        {t:'Restart your agent. The skill loads on its own when you ask for UI work.'}],
      prompt:'Use ui-ux-pro-max. I\'m designing [your product] for [who it\'s for].\nPropose 3 different visual directions. For each: the mood, a colour palette, a font pair, one real product as a reference, and why it fits these users.\nWait for my pick, then write the design tokens for it.',
      tip:'Ask for 3 directions, not one. Picking between options is faster than fixing a single one.'},
    'impeccable':{
      name:'Impeccable', kind:'Skill + hook', by:'Paul Bakaus', repo:'pbakaus/impeccable', license:'Apache-2.0', stars:'129k',
      what:'A design vocabulary for your agent. Steer with polish and bolder, review with critique and audit, and catch AI slop before it ships.',
      when:['Before you hand a screen to a developer or a client.','The agent built a page and it looks "AI-made".'],
      setup:[
        {t:'In your project folder, run:',code:'npx impeccable install'},
        {t:'Say yes to the design hook. It checks every screen the agent edits before it calls the work done.'},
        {t:'Reload your agent, then set it up for this project:',code:'/impeccable init'},
        {t:'On Codex, write $impeccable init instead.'}],
      prompt:'Use impeccable to critique and audit [the screen, page or URL].\nCheck hierarchy, spacing, contrast, accessibility and anything that looks generic.\nList the issues as Blocker, Major and Minor, each with the fix. Fix the Blockers first and show me before and after.',
      tip:'Using a brand font it keeps flagging? Allow it once: npx impeccable ignores add-value overused-font "Your Font" --reason "Brand font"'},
    'taste-skill':{
      name:'Taste Skill', kind:'Skill', by:'Leonxlnx', repo:'Leonxlnx/taste-skill', license:'MIT', stars:'132k',
      what:'Gives your agent taste: art direction, reference images and a browser check, instead of a generic AI page.',
      when:['Landing pages and sales pages.','You want a bold new direction, not the default template look.'],
      setup:[
        {t:'You need Node 22 or newer and Chrome. In your project folder, run:',code:'npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend'},
        {t:'Or as a Claude Code plugin, inside Claude Code:',code:'/plugin marketplace add Leonxlnx/taste-skill\n/plugin install taste-skill@taste-skill'},
        {t:'Restart your agent.'}],
      prompt:'Use design-taste-frontend to art-direct the landing page for [your product].\nStart with reference images and one clear direction, and tell me why it fits.\nBuild it, check it in the browser, and fix anything that looks generic before you call it done.',
      tip:'Strongest on landing and sales pages, more than on app screens.'}
    ,'spec-kit':{
      name:'Spec Kit', kind:'CLI + skills', by:'GitHub', repo:'github/spec-kit', license:'MIT', stars:'157k',
      what:'Spec-driven development from GitHub. You write what to build and why, and the agent turns it into a plan, a task list and working code, one checked step at a time.',
      when:['A feature is decided and is going to the developers.','You want the agent to follow a spec, not guess from one chat message.'],
      setup:[
        {t:'You need Python 3.11 or newer and uv. Install the Specify tool:',code:'uv tool install specify-cli'},
        {t:'Start a project set up for Claude Code (or use specify integration install claude inside a project you already have):',code:'specify init my-project --integration claude\ncd my-project'},
        {t:'Open Claude Code in that folder. The /speckit commands run in the agent chat, not in the terminal. Using another agent? Change claude to its key, for example copilot or codex.'}],
      prompt:'/speckit-constitution Keep it simple, accessible and tested. Mobile first.\n/speckit-specify [The feature in plain words: who it is for, what they can do, and what success looks like.]\n/speckit-plan [Your stack, for example Next.js with Supabase.]\n/speckit-tasks',
      tip:'Run one command at a time and read the result before the next. Then use /speckit-implement to build.'}
    ,'pm-skills':{
      name:'PM Skills', kind:'Plugins', by:'Pawel Huryn', repo:'phuryn/pm-skills', license:'MIT', stars:'29k',
      what:'A product manager\u2019s toolbox for your agent: 9 plugins for discovery, strategy, market research, PRDs, metrics and launches. Each command chains proven frameworks into one guided flow.',
      when:['A new idea, before anyone designs or builds it.','You need a PRD, a priority list or a north star metric.'],
      setup:[
        {t:'Inside Claude Code, add the marketplace:',code:'/plugin marketplace add phuryn/pm-skills'},
        {t:'Install the plugins you need. Start with these three:',code:'/plugin install pm-product-discovery@pm-skills\n/plugin install pm-product-strategy@pm-skills\n/plugin install pm-execution@pm-skills'},
        {t:'Using Claude Cowork? Open Customize, then Browse plugins, Personal, +, Add marketplace from GitHub, and type phuryn/pm-skills. On Codex, use codex plugin marketplace add phuryn/pm-skills.'}],
      prompt:'/discover [Your idea in one or two lines, and who it is for.]\nList the riskiest assumptions, rank them, and suggest the cheapest experiment to test each one.',
      tip:'Next: /write-prd turns the winning idea into a PRD, and /north-star picks the one metric to watch.'}
    ,'last30days':{
      name:'last30days', kind:'Skill', by:'Matt Van Horn', repo:'mvanhorn/last30days-skill', license:'MIT', stars:'87k',
      what:'Researches what real people said about any topic in the last 30 days: Reddit, X, YouTube, Hacker News and more, ranked by upvotes, likes and views, not by editors.',
      when:['Before a new feature: what do users love and hate about the topic right now?','Before a meeting: what is this company or person doing this month?'],
      setup:[
        {t:'Inside Claude Code, run these two lines:',code:'/plugin marketplace add mvanhorn/last30days-skill\n/plugin install last30days'},
        {t:'Using Codex, Cursor or another agent? Run this in your terminal instead:',code:'npx skills add mvanhorn/last30days-skill -g'},
        {t:'Reddit, Hacker News and GitHub work right away with no key. The first run offers a setup wizard to add more sources like X and YouTube.'}],
      prompt:'/last30days [your topic, for example: habit tracker apps]\nThen sum it up for a product team: the top 5 complaints, the top 5 things people love, and 3 feature ideas, each with the posts that back it.',
      tip:'Use one install method per machine, or the command shows up twice.'}
    ,'firecrawl':{
      name:'Firecrawl', kind:'MCP', by:'Firecrawl', repo:'firecrawl/firecrawl', license:'AGPL-3.0', stars:'223k', price:'Free tier',
      what:'Lets your agent read any website as clean text: pages, prices, pricing tables and content. The easy way to study competitors or your own site.',
      when:['A competitor study: features, pricing and the words they use.','You want the agent to read a whole site, not one screenshot.'],
      setup:[
        {t:'In your terminal, add the hosted server to Claude Code. No key needed to start:',code:'claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp'},
        {t:'Restart Claude Code. Scrape and search work free with a monthly limit. For crawling whole sites, make a free account at firecrawl.dev and add your key.'}],
      prompt:'Use Firecrawl to read the sites of [competitor 1], [competitor 2] and [competitor 3].\nCompare them in one table: who it is for, main features, pricing, and the promise on the home page.\nThen tell me the gap none of them covers.',
      tip:'Respect each site\u2019s terms. Read public pages only.'}
    ,'playwright-mcp':{
      name:'Playwright MCP', kind:'MCP', by:'Microsoft', repo:'microsoft/playwright-mcp', license:'Apache-2.0', stars:'41k',
      what:'Gives your agent a real browser. It clicks through your product like a user, fills forms, and takes screenshots of every step.',
      when:['Screenshots of a whole flow for a review or a case study.','Checking a live product after a change, step by step.'],
      setup:[
        {t:'You need Node 18 or newer. In your terminal, run:',code:'claude mcp add playwright npx @playwright/mcp@latest'},
        {t:'Restart Claude Code. On Cursor, VS Code and others, add an MCP server with the command npx @playwright/mcp@latest.'}],
      prompt:'Use Playwright to open [your product URL] at phone size.\nGo through the [sign-up] flow like a new user and take a screenshot of every screen.\nList every place where you got stuck or something looked broken.',
      tip:'Pages behind a login? Sign in once in the browser it opens, then ask again.'}
    ,'context7':{
      name:'Context7', kind:'MCP or skill', by:'Upstash', repo:'upstash/context7', license:'MIT', stars:'67k',
      what:'Gives your agent up-to-date docs for any library, so the code it writes uses today\u2019s version and not one from its training.',
      when:['Building with a library that changes often, like Next.js or Tailwind.','The agent keeps writing code that no longer works.'],
      setup:[
        {t:'You need Node 22.13 or newer. In your terminal, run:',code:'npx ctx7 setup --claude'},
        {t:'It signs you in, makes a free key, and installs the skill. Change --claude to --cursor or --opencode for those tools.'}],
      prompt:'Build [the feature] with [library and version]. use context7\nCheck the current docs before you write any code, and tell me which docs you used.',
      tip:'Add \u201cuse context7\u201d to any prompt to make sure it checks the docs.'}
  };
  var STEPS=['About','Set up','First prompt'];
  var I={x:'<path d="M6 6L18 18"/><path d="M18 6L6 18"/>',copy:'<path d="M8 8H20V20H8Z"/><path d="M16 8V4H4V16H8"/>',
    check:'<path d="M4 12.5L9 17.5L20 6.5"/>',ne:'<path d="M7 17L17 7"/><path d="M8 7H17V16"/>',r:'<path d="M4 12H20"/><path d="M13 5L20 12L13 19"/>',l:'<path d="M20 12H4"/><path d="M11 5L4 12L11 19"/>'};
  function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+I[n]+'</svg>'}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  var css=
  '.tp{position:fixed;inset:0;z-index:9999;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:20px;background:rgba(0,0,0,.62);opacity:0;transition:opacity .2s}'+
  '.tp.on{opacity:1}'+
  '.tp-box{position:relative;display:flex;flex-direction:column;width:min(600px,100%);max-height:calc(100vh - 40px);background:var(--paper);color:var(--ink);border:var(--thick);box-shadow:10px 10px 0 var(--ink);transform:translateY(24px);transition:transform .28s cubic-bezier(.2,.9,.3,1.2)}'+
  '.tp.on .tp-box{transform:none}'+
  '.tp-bar{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;background:var(--bar);color:var(--paper);padding:12px 12px 12px 26px;flex:none}'+
  '.tp-bar small{display:block;font:600 12px/1 var(--disp);letter-spacing:.1em;text-transform:uppercase;opacity:.7;margin-bottom:8px;padding-top:4px}'+
  '.tp-bar h2{font:700 30px/.95 var(--disp);text-transform:uppercase;margin:0}'+
  '.tp-x{flex:none;width:40px;height:40px;display:grid;place-items:center;background:var(--paper);color:var(--ink);border:2px solid var(--paper);cursor:pointer;padding:0}'+
  '.tp-x:hover{background:transparent;color:var(--paper)}'+
  '.tp svg{width:18px;height:18px;flex:none}'+
  '.tp-meta{display:flex;flex-wrap:wrap;gap:8px;padding:14px 26px;border-bottom:var(--line);flex:none}'+
  '.tp-meta span{border:var(--line);padding:4px 9px;font:600 12px/1 var(--disp);letter-spacing:.06em;text-transform:uppercase}'+
  '.tp-steps{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:var(--line);flex:none}'+
  '.tp-steps button{display:flex;align-items:center;gap:8px;padding:11px 14px;border:0;border-left:var(--line);background:transparent;color:var(--ink);font:600 13px/1.1 var(--disp);letter-spacing:.05em;text-transform:uppercase;cursor:pointer;text-align:left}'+
  '.tp-steps button:first-child{border-left:0}'+
  '.tp-steps b{width:22px;height:22px;flex:none;display:grid;place-items:center;border:2px solid currentColor;font:700 12px/1 var(--disp)}'+
  '.tp-steps button[aria-selected=true]{background:var(--ink);color:var(--paper)}'+
  '.tp-body{padding:22px 26px;overflow:auto;flex:1 1 auto;min-width:0}'+
  '.tp-body h3{font:700 13px/1 var(--disp);letter-spacing:.1em;text-transform:uppercase;color:var(--g3);margin:0 0 10px}'+
  '.tp-body p{font-size:16px;line-height:1.5;margin:0 0 18px}'+
  '.tp-body ul{list-style:none;display:grid;gap:8px;margin:0 0 6px;padding:0}'+
  '.tp-body li{display:flex;gap:10px;font-size:15px;line-height:1.4}'+
  '.tp-body li svg{margin-top:2px}'+
  '.tp-st{margin:0 0 16px}.tp-st p{margin:0 0 8px;font-size:15px}'+
  '.tp-code{position:relative;background:#0a0a0a;color:#f4f4f1;border:var(--line);padding:14px 96px 14px 14px;font:500 13px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre;overflow-x:auto}'+
  '.tp-code.pr{font:400 15px/1.55 var(--disp);padding:16px 16px 60px;white-space:pre-wrap;overflow:visible}'+
  '@media (max-width:640px){.tp-code:not(.pr){padding:52px 14px 14px}}'+
  '.tp-cp{position:absolute;right:8px;top:8px;display:inline-flex;align-items:center;gap:6px;padding:7px 10px;background:#f4f4f1;color:#0a0a0a;border:2px solid #f4f4f1;font:700 12px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;cursor:pointer}'+
  '.tp-code.pr .tp-cp{top:auto;bottom:10px}'+
  '.tp-cp:hover{background:transparent;color:#f4f4f1}'+
  '.tp-tip{border:var(--line);background:var(--tint-2);padding:10px 12px;font-size:14px;line-height:1.4;margin-top:4px}'+
  '.tp-tip b{font-weight:700}'+
  '.tp-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 26px;border-top:var(--line);flex:none}'+
  '.tp-btn{display:inline-flex;align-items:center;gap:9px;font:700 14px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;padding:13px 18px;border:var(--thick);background:var(--ink);color:var(--paper);box-shadow:var(--sh-sm);text-decoration:none;cursor:pointer;transition:transform .08s,box-shadow .08s}'+
  '.tp-btn.o{background:var(--paper);color:var(--ink)}'+
  '.tp-btn:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink)}'+
  '.tp-btn:active{transform:translate(4px,4px);box-shadow:none}'+
  '.tp-back{background:none;border:0;color:var(--g3);font:600 13px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:8px 0}'+
  '.tp-back:hover{color:var(--ink)}.tp-back[hidden]{display:none}'+
  '.tp :focus-visible{outline:3px solid var(--ink);outline-offset:3px}'+
  '@media (max-width:640px){.tp{place-items:end center;padding:0}.tp-box{max-height:92vh;box-shadow:none;border-width:3px 0 0}.tp-bar{padding-left:18px}.tp-bar h2{font-size:24px}.tp-meta,.tp-body,.tp-foot{padding-left:18px;padding-right:18px}.tp-steps button{flex-direction:column;align-items:flex-start;padding:10px;font-size:12px}}'+
  '@media (prefers-reduced-motion:reduce){.tp,.tp-box{transition:none}}';
  var styled=false,opener=null;
  function copy(btn,text){
    function done(){var s=btn.querySelector('span');btn.innerHTML=ic('check')+'<span>Copied</span>';setTimeout(function(){btn.innerHTML=ic('copy')+'<span>Copy</span>'},1600)}
    if(navigator.clipboard)navigator.clipboard.writeText(text).then(done,fallback);else fallback();
    function fallback(){var t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();done()}
  }
  function codeBox(text,cls){return '<div class="tp-code'+(cls?' '+cls:'')+'">'+esc(text)+'<button type="button" class="tp-cp" data-copy="'+esc(text)+'">'+ic('copy')+'<span>Copy</span></button></div>'}
  function body(t,i){
    if(i===0)return '<h3>What it does</h3><p>'+esc(t.what)+'</p><h3>Use it when</h3><ul>'+t.when.map(function(w){return '<li>'+ic('check')+'<span>'+esc(w)+'</span></li>'}).join('')+'</ul>';
    if(i===1)return t.setup.map(function(s,k){return '<div class="tp-st"><p><b>'+(k+1)+'.</b> '+esc(s.t)+'</p>'+(s.code?codeBox(s.code):'')+'</div>'}).join('');
    return '<h3>Your first prompt</h3><p>Copy it, paste it in your agent, and change the parts in [brackets].</p>'+codeBox(t.prompt,'pr')+(t.tip?'<div class="tp-tip"><b>Tip.</b> '+esc(t.tip)+'</div>':'');
  }
  function open(id){
    var t=T[id];if(!t)return;
    if(!styled){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);styled=true}
    var gh='https://github.com/'+t.repo,step=0;
    var w=document.createElement('div');w.className='tp';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','tpH');
    w.innerHTML='<div class="tp-box"><div class="tp-bar"><div><small>'+esc(t.kind)+' · by '+esc(t.by)+'</small><h2 id="tpH">'+esc(t.name)+'</h2></div><button class="tp-x" type="button" aria-label="Close">'+ic('x')+'</button></div>'+
      '<div class="tp-meta"><span>★ '+esc(t.stars)+' on GitHub · '+CHECKED+'</span><span>'+esc(t.license)+'</span><span>'+esc(t.price||'Free')+'</span></div>'+
      '<div class="tp-steps" role="tablist">'+STEPS.map(function(s,k){return '<button type="button" role="tab" data-s="'+k+'"><b>'+(k+1)+'</b><span>'+s+'</span></button>'}).join('')+'</div>'+
      '<div class="tp-body" role="tabpanel"></div>'+
      '<div class="tp-foot"><button type="button" class="tp-back">'+ic('l')+'<span>Back</span></button><span class="tp-go"></span></div></div>';
    document.body.appendChild(w);
    var bd=w.querySelector('.tp-body'),back=w.querySelector('.tp-back'),go=w.querySelector('.tp-go');
    function show(i){step=i;bd.innerHTML=body(t,i);bd.scrollTop=0;
      w.querySelectorAll('.tp-steps button').forEach(function(b,k){b.setAttribute('aria-selected',k===i)});
      back.hidden=i===0;
      go.innerHTML=i<2?'<button type="button" class="tp-btn tp-next"><span>'+(i===0?'Set it up':'Write the first prompt')+'</span>'+ic('r')+'</button>'
        :'<a class="tp-btn o" href="'+gh+'" target="_blank" rel="noopener"><span>Open on GitHub</span>'+ic('ne')+'</a>';
      var n=go.querySelector('.tp-next');if(n)n.onclick=function(){show(step+1)};
      bd.querySelectorAll('.tp-cp').forEach(function(b){b.onclick=function(){copy(b,b.getAttribute('data-copy'))}});
    }
    w.querySelectorAll('.tp-steps button').forEach(function(b){b.onclick=function(){show(+b.dataset.s)}});
    back.onclick=function(){show(Math.max(0,step-1))};
    show(0);
    requestAnimationFrame(function(){w.classList.add('on')});
    setTimeout(function(){var n=w.querySelector('.tp-next');(n||w.querySelector('.tp-x')).focus({preventScroll:true})},60);
    function close(){w.classList.remove('on');document.removeEventListener('keydown',key);setTimeout(function(){w.remove()},220);if(opener&&opener.focus)opener.focus({preventScroll:true})}
    function key(e){if(e.key==='Escape')close();
      if(e.key==='Tab'){var f=[].filter.call(w.querySelectorAll('a,button'),function(x){return !x.hidden&&x.offsetParent!==null}),a=f[0],b=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}}
    document.addEventListener('keydown',key);
    w.querySelector('.tp-x').onclick=close;
    w.addEventListener('click',function(e){if(e.target===w)close()});
  }
  document.querySelectorAll('[data-tool]').forEach(function(el){
    el.setAttribute('aria-haspopup','dialog');
    el.addEventListener('click',function(e){if(!T[el.dataset.tool])return;e.preventDefault();opener=el;open(el.dataset.tool)});
  });
  // 2026-12-22: each tool now has its own page, so old ?tool=<id> links go there
  var q=new URLSearchParams(location.search).get('tool');if(q&&T[q])location.replace('tools/'+q);
  window.HUA_TOOLS=T;
})();
