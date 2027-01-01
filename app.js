/* Alpha University Burao - educational prototype only.
   There is NO authentication, backend, shared database, or university submission.
   Demo records stay in the browser localStorage; do not enter real personal data. */
'use strict';
const PROGRAMS = [
    { id: 'ict', faculty: 'ICT', level: 'Undergraduate', name: 'Computer Science & ICT', icon: '💻', blurb: 'Explore programming, networking, information systems and practical digital skills.', topics: ['Programming', 'Networking', 'Databases', 'Cloud Computing'], duration: 'Duration: confirm with university' },
    { id: 'health', faculty: 'Health Sciences', level: 'Undergraduate', name: 'Health Sciences', icon: '🩺', blurb: 'Learn the foundations of public health, health information and community services.', topics: ['Public Health', 'Health Data', 'Professional Practice', 'Research'], duration: 'Duration: confirm with university' },
    { id: 'business', faculty: 'Business & Economics', level: 'Undergraduate', name: 'Accounting & Finance', icon: '📊', blurb: 'Build knowledge of financial reporting, accounting principles and business analysis.', topics: ['Accounting', 'Finance', 'Business Analytics', 'Economics'], duration: 'Duration: confirm with university' },
    { id: 'social', faculty: 'Social Sciences', level: 'Undergraduate', name: 'Development Studies', icon: '🌍', blurb: 'Explore social development, research, communication and public policy.', topics: ['Research', 'Community', 'Policy', 'Projects'], duration: 'Duration: confirm with university' },
    { id: 'nursing', faculty: 'Health Sciences', level: 'Undergraduate', name: 'Nursing', icon: '❤️', blurb: 'Discover healthcare foundations and the importance of safe, responsible clinical practice.', topics: ['Patient Care', 'Ethics', 'Science', 'Communication'], duration: 'Duration: confirm with university' },
    { id: 'admin', faculty: 'Social Sciences', level: 'Undergraduate', name: 'Public Administration', icon: '🏛️', blurb: 'Study organizations, public institutions, leadership and service delivery.', topics: ['Management', 'Governance', 'Research', 'Leadership'], duration: 'Duration: confirm with university' },
    { id: 'midwifery', faculty: 'Health Sciences', level: 'Undergraduate', name: 'Midwifery', icon: '🌱', blurb: 'Review introductory maternal-health concepts and healthcare communication.', topics: ['Health', 'Community', 'Care', 'Communication'], duration: 'Duration: confirm with university' },
    { id: 'sharia', faculty: 'Sharia & Law', level: 'Undergraduate', name: 'Islamic Sharia & Law', icon: '⚖️', blurb: 'Explore legal reasoning, ethics and the study of Islamic jurisprudence.', topics: ['Law', 'Ethics', 'Research', 'Society'], duration: 'Duration: confirm with university' },
    { id: 'hrm', faculty: 'Business & Economics', level: 'Undergraduate', name: 'Human Resource Management', icon: '🤝', blurb: 'Develop practical knowledge of recruitment, teamwork, leadership and organizations.', topics: ['Management', 'People', 'Leadership', 'Operations'], duration: 'Duration: confirm with university' }
];
const $ = id => document.getElementById(id);
const clean = str => String(str ?? '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
function safeJson(id, def) { try {
    return JSON.parse(localStorage.getItem(id)) ?? def;
}
catch {
    return def;
} }
function store(id, v) { try {
    localStorage.setItem(id, JSON.stringify(v));
    return true;
}
catch {
    alert('Browser storage is unavailable or full.');
    return false;
} }
function initNav() { const btn = $('menu-toggle'); const links = $('nav-links'); btn?.addEventListener('click', () => { const open = links.classList.toggle('open'); btn.setAttribute('aria-expanded', String(open)); }); document.querySelectorAll('a[href]').forEach(a => { try {
    if (new URL(a.href).pathname === location.pathname)
        a.classList.add('active');
}
catch { } }); }
function renderPrograms(target = 'program-grid', limit = 99) { const host = $(target); if (!host)
    return; let filter = ($('faculty-filter')?.value || 'all').toLowerCase(); let q = ($('program-search')?.value || '').trim().toLowerCase(); let arr = PROGRAMS.filter(x => (filter === 'all' || x.faculty.toLowerCase() === filter) && [x.name, x.faculty, ...x.topics].join(' ').toLowerCase().includes(q)).sort((a,b) => $('sort-program')?.value === 'Name Z–A' ? b.name.localeCompare(a.name) : $('sort-program')?.value === 'Name A–Z' ? a.name.localeCompare(b.name) : 0).filter(p => !($('favorites-only')?.getAttribute('aria-pressed') === 'true') || safeJson('alpha_favorites', []).includes(p.id)).slice(0, limit); host.innerHTML = arr.length ? arr.map((p, i) => `<article class="card program-card"><div class="prog-image" style="background:${['#dbeef0', '#f2ebe0', '#e5edfa', '#e8efdf', '#f6e6e8'][i % 5]}"><span class="code">${clean(p.faculty)}</span><span class="giant" aria-hidden="true">${p.icon}</span></div><div class="card-pad"><span class="tag">${clean(p.level)} · Learning example</span><h3>${clean(p.name)}</h3><p>${clean(p.blurb)}</p><div class="tags">${p.topics.slice(0, 3).map(v => `<span class="tag">${clean(v)}</span>`).join('')}</div><div class="prog-meta"><a class="textlink" href="academics.html?program=${encodeURIComponent(p.id)}">Explore course →</a><button class="save-program" data-program="${p.id}" aria-pressed="${safeJson('alpha_favorites', []).includes(p.id)}">${safeJson('alpha_favorites', []).includes(p.id) ? "★ Saved" : "☆ Save"}</button></div></div></article>`).join('') : `<div class="empty">No programs found. Try another name or faculty.</div>`; if ($('results-count'))
    $('results-count').textContent = `Showing ${arr.length} learning examples`; }
function setupPrograms() { if (!$('program-grid'))
    return; let params = new URLSearchParams(location.search); let pid = params.get('program'); if (pid) {
    let p = PROGRAMS.find(p => p.id === pid);
    if (p && $('program-search')) {
        $('program-search').value = p.name;
        setTimeout(() => document.querySelector('.filter-panel')?.scrollIntoView({ block: 'center' }), 100);
    }
} renderPrograms('program-grid', $('faculty-filter') ? 99 : 3); $('program-search')?.addEventListener('input', () => renderPrograms()); $('faculty-filter')?.addEventListener('change', () => renderPrograms()); }
function populateProgramOptions() { document.querySelectorAll('[data-program-options]').forEach(sel => { sel.insertAdjacentHTML('beforeend', PROGRAMS.map(p => `<option value="${clean(p.name)}">${clean(p.name)}</option>`).join('')); }); }
function setupAdmission() { const form = $('admission-form'); if (!form)
    return; let result = $('admission-result'); form.addEventListener('submit', ev => { ev.preventDefault(); if (!form.reportValidity())
    return; const data = Object.fromEntries(new FormData(form)); let id = 'DEMO-' + Date.now().toString(36).toUpperCase().slice(-7); let record = { id, name: data.name.trim(), program: data.program, level: data.level, goal: data.goal.trim().slice(0, 200), intake: data.intake, mode: data.mode, schedule: data.schedule, qualification: data.qualification, interest: data.interest, studyHours: Number(data['study-hours']), created: new Date().toLocaleString() }; if (!store('alpha_demo_application', record))
    return; result.classList.add('show'); result.innerHTML = `<h3>✓ Sample application generated</h3><p>Thank you, <strong>${clean(record.name)}</strong>. Your sample record has been saved on this browser only.</p><p><strong>Selected program:</strong> ${clean(record.program)}<br><strong>Intake / mode:</strong> ${clean(record.intake)} / ${clean(record.mode)}<br><strong>Schedule:</strong> ${clean(record.schedule)}<br><strong>Qualification / interest:</strong> ${clean(record.qualification)} / ${clean(record.interest)}<br><strong>Study hours:</strong> ${record.studyHours}<br><strong>Reference:</strong> <code>${clean(id)}</code></p><p class="small" style="color:#e3eded">Not submitted to Alpha University. No email or university database receives this form.</p><button type="button" class="btn gold sm" id="download-application">Download sample record</button>`; record.id = id; store('alpha_demo_application', record); $('download-application').addEventListener('click', () => download('demo-application.json', JSON.stringify(record, null, 2), 'application/json')); result.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }); $('clear-application')?.addEventListener('click', () => { form.reset(); result.classList.remove('show'); localStorage.removeItem('alpha_demo_application'); }); }
function download(filename, content, type = 'text/plain') { const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); }
function addGradeRow(name = 'Cloud Computing', marks = 86, credits = 3) { const wrapper = $('grade-rows'); if (!wrapper)
    return; const row = document.createElement('div'); row.className = 'rowfields'; row.innerHTML = `<div class="field"><label>Course title</label><input class="grade-name" maxlength="60" value="${clean(name)}" aria-label="Course name"></div><div class="field"><label>Mark (0–100)</label><input class="grade-mark" type="number" min="0" max="100" value="${marks}" aria-label="Mark"></div><div class="field"><label>Credit hours</label><input class="grade-credit" type="number" min="1" max="10" value="${credits}" aria-label="Credits"></div><button type="button" class="delete-row" title="Remove course" aria-label="Remove course">×</button>`; row.querySelector('.delete-row').addEventListener('click', () => row.remove()); wrapper.appendChild(row); }
function setupPortal() { if (!$('grade-rows'))
    return; addGradeRow('Cloud Computing', 86, 3); addGradeRow('Web Development', 78, 3); addGradeRow('Database Systems', 92, 3); let msg = $('grade-message'); $('add-grade').addEventListener('click', () => addGradeRow('New Course', 75, 3)); $('calculate-grade').addEventListener('click', () => { let rows = [...document.querySelectorAll('.rowfields')].map(r => ({ name: r.querySelector('.grade-name').value.trim(), marks: r.querySelector('.grade-mark').value.trim() === '' ? NaN : Number(r.querySelector('.grade-mark').value), credit: Number(r.querySelector('.grade-credit').value) })); if (!rows.length || rows.some(v => !v.name || !Number.isFinite(v.marks) || v.marks < 0 || v.marks > 100 || !Number.isInteger(v.credit) || v.credit < 1 || v.credit > 10)) {
    msg.textContent = 'Please enter a title, mark (0–100) and whole credit hours (1–10) for every course.';
    msg.style.color = '#a14c24';
    return;
} let sum = rows.reduce((a, r) => a + r.marks * r.credit, 0), c = rows.reduce((a, r) => a + r.credit, 0), average = sum / c; let letter = average >= 90 ? 'A' : average >= 80 ? 'B' : average >= 70 ? 'C' : average >= 60 ? 'D' : 'F'; let gradePoints = rows.reduce((a, r) => a + (r.marks >= 90 ? 4 : r.marks >= 80 ? 3 : r.marks >= 70 ? 2 : r.marks >= 60 ? 1 : 0) * r.credit, 0) / c; $('avg-mark').textContent = average.toFixed(1) + '%'; $('grade-letter').textContent = letter; $('grade-gpa').textContent = gradePoints.toFixed(2); msg.textContent = 'Results calculated successfully. Grades are demonstration rules, not official university grading policy.'; msg.style.color = '#087f78'; const record = { alias: $('student-alias').value.trim(), semester: $('semester').value, rows, average: average.toFixed(2), gpa: gradePoints.toFixed(2), letter, created: new Date().toISOString() }; store('alpha_demo_grades', record); $('grade-export').disabled = false; $('grade-export').onclick = () => download('semester8-demo-grades.csv', 'Course,Marks,Credits\n' + rows.map(r => `"${( /^[=+@\-\t\r]/.test(r.name) ? "'" + r.name : r.name ).replaceAll('"', '""')}",${r.marks},${r.credit}`).join('\n'), 'text/csv'); $('grade-detail').innerHTML = rows.map(r => `<tr><td>${clean(r.name)}</td><td>${r.marks}%</td><td>${r.credit}</td></tr>`).join(''); }); $('reset-grades').addEventListener('click', () => { localStorage.removeItem('alpha_demo_grades'); $('grade-rows').innerHTML = ''; addGradeRow('Cloud Computing', 86, 3); addGradeRow('Web Development', 78, 3); addGradeRow('Database Systems', 92, 3); $('avg-mark').textContent = '—'; $('grade-letter').textContent = '—'; $('grade-gpa').textContent = '—'; $('grade-detail').innerHTML = ''; $('grade-export').disabled = true; msg.textContent = 'Reset to sample courses.'; }); }
function setupCloudLab() {
    if (!$('cloud-file-form'))
        return;
    let files = safeJson('alpha_demo_files', []);
    function show() { let box = $('files-list'); box.innerHTML = files.length ? files.map((f, i) => `<div class="cloud-file"><span>📄 <strong>${clean(f.name)}</strong> <small>${clean(f.size)} chars</small><br><span class="small">${clean(f.content.slice(0, 90))}${f.content.length > 90 ? "…" : ""}</span></span><button data-del="${i}" aria-label="Remove demo file">Remove</button></div>`).join('') : '<div class="empty">No simulated files yet. Add a note below.</div>'; box.querySelectorAll('button[data-del]').forEach(b => b.addEventListener('click', () => { files.splice(Number(b.dataset.del), 1); store('alpha_demo_files', files); show(); })); $('file-count').textContent = files.length; }
    show();
    $('cloud-file-form').addEventListener('submit', e => { e.preventDefault(); let name = $('cloud-file-name').value.trim(), content = $('cloud-file-text').value.trim(); if (!name || !content)
        return; if (files.length >= 8) {
        alert('Demo limit: keep up to 8 notes. Remove one first.');
        return;
    } files.push({ name: name.slice(0, 40), size: content.length, content: content.slice(0, 1200) }); if (store('alpha_demo_files', files)) {
        show();
        e.target.reset();
    } });
    $('clear-files').addEventListener('click', () => { if (confirm('Clear all demonstration notes stored in this browser?')) {
        files = [];
        store('alpha_demo_files', files);
        show();
    } });
    $('run-monitor').addEventListener('click', simulateMonitor);
    $('run-monitor').click();
    $('calc-capacity').addEventListener('click', () => { let users = Number($('visitors').value), per = Number($('per-server').value); if (!Number.isFinite(users) || !Number.isFinite(per) || users < 1 || per < 1) {
        $('capacity-answer').textContent = 'Enter positive numbers.';
        return;
    } let count = Math.ceil(users / per); $('capacity-answer').innerHTML = `For <b>${users.toLocaleString()}</b> visitors, your simplified model needs <b>${count}</b> server${count === 1 ? '' : 's'} at ${per} visitors/server. This is a classroom estimate, not a real cloud capacity plan.`; });
}
function setupContact() { let form = $('contact-form'); if (!form)
    return; form.addEventListener('submit', e => { e.preventDefault(); if (!form.reportValidity())
    return; let data = Object.fromEntries(new FormData(form)); let saved = { topic: data.topic, role: data['contact-role'], priority: data.priority, rating: data.rating, message: data.message.slice(0, 500), time: new Date().toLocaleString() }; if (!store('alpha_demo_message', saved))
    return; let result = $('contact-success'); result.classList.add('show'); result.innerHTML = `<h3>✓ Message preview saved locally</h3><p><strong>Topic:</strong> ${clean(saved.topic)}<br>Role: ${clean(saved.role)} · Priority: ${clean(saved.priority)}<br>Rating: ${clean(saved.rating)}</p><p>${clean(saved.message)}</p><p class="small" style="color:#d5e9ed">This is a teaching example. Your message has NOT been sent to the university.</p>`; form.reset(); }); }
function showYear() { document.querySelectorAll('[data-year]').forEach(x => x.textContent = new Date().getFullYear()); }
document.addEventListener('DOMContentLoaded', () => { initNav(); showYear(); populateProgramOptions(); setupPrograms(); setupAdmission(); setupPortal(); setupCloudLab(); setupContact(); });

// Version 2: animated visualizations, richer inputs and project tools.
let cpuHistory = [];
let monitorTimer = null;
function simulateMonitor() {
    const base = Number($('sim-demand').value);
    if (!Number.isFinite(base) || base < 1 || base > 10000) {
        $('sim-status').textContent = 'Enter 1–10,000 hypothetical visitors.';
        return;
    }
    const factor = {Normal: 1, Peak: 2.4, Quiet: 0.4}[$('traffic-mode').value] || 1;
    const traffic = Math.max(1, Math.round(base * factor * (0.8 + Math.random() * 0.4)));
    const cpu = Math.min(100, Math.round(12 + traffic / 9 + Math.random() * 10));
    const latency = Math.round(35 + cpu * 2.4 + Math.random() * 35);
    $('sim-users').textContent = traffic.toLocaleString();
    $('sim-cpu').textContent = cpu + '%';
    $('sim-latency').textContent = latency + ' ms';
    $('sim-status').textContent = cpu >= 75 ? 'SIMULATED: high load — investigate capacity.' : 'SIMULATED: healthy example workload.';
    cpuHistory.push(cpu);
    cpuHistory = cpuHistory.slice(-12);
    $('monitor-bars').innerHTML = cpuHistory.map((v,i) => `<div class="bar animated-bar" style="height:${v}%" title="Observation ${i+1}: ${v}%"><span>${v}</span></div>`).join('');
    const points = cpuHistory.map((v,i) => `${45 + i * 40},${140 - v * 1.2}`).join(' ');
    $('cpu-history').innerHTML = `<g stroke="currentColor" opacity=".16"><path d="M45 20H490 M45 80H490 M45 140H490"/></g><g fill="currentColor" font-size="11"><text x="4" y="24">100%</text><text x="12" y="84">50%</text><text x="20" y="144">0%</text></g><polyline class="motion-line" points="${points}" fill="none" stroke="#17bcb3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + cpuHistory.map((v,i) => `<circle cx="${45+i*40}" cy="${140-v*1.2}" r="4" fill="#e6b75c"/>`).join('');
}
function bars(id, items, max, suffix='') {
    const box = $(id);
    if (!box) return;
    box.innerHTML = items.map(([label,value]) => `<div class="data-bar"><div><span>${clean(label)}</span><strong>${Number(value).toLocaleString(undefined,{maximumFractionDigits:1})}${suffix}</strong></div><div class="bar-track"><div class="bar-fill" style="--bar-width:${max>0?Math.max(0,Math.min(100,value/max*100)):0}%"></div></div></div>`).join('');
}
function setupV2() {
    const theme = $('theme-toggle');
    function setTheme(dark) {
        document.documentElement.classList.toggle('dark', dark);
        theme?.setAttribute('aria-pressed', String(dark));
        theme?.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    setTheme(safeJson('alpha_theme', false));
    theme?.addEventListener('click', () => {
        const dark = !document.documentElement.classList.contains('dark');
        setTheme(dark); try { localStorage.setItem('alpha_theme', JSON.stringify(dark)); } catch {}
    });
    $('sort-program')?.addEventListener('change', () => renderPrograms());
    $('favorites-only')?.addEventListener('click', e => {
        const b=e.currentTarget, active=b.getAttribute('aria-pressed')!=='true';
        b.setAttribute('aria-pressed', String(active)); b.textContent=active?'★ Saved only':'☆ Saved only'; renderPrograms();
    });
    $('program-grid')?.addEventListener('click', e => {
        const b=e.target.closest('[data-program]'); if (!b) return;
        let list=safeJson('alpha_favorites', []);
        list=list.includes(b.dataset.program)?list.filter(x=>x!==b.dataset.program):[...list,b.dataset.program];
        if (store('alpha_favorites',list)) renderPrograms('program-grid',$('faculty-filter')?99:3);
    });
    const app=$('admission-form');
    if(app){
        const update=()=>{const fields=[...app.querySelectorAll('[required]')];const done=fields.filter(f=>f.checkValidity()).length; const pct=Math.round(done/fields.length*100); $('application-bar').value=pct; $('application-progress').textContent=pct+'%';};
        app.addEventListener('input',update); app.addEventListener('change',update); app.addEventListener('reset',()=>setTimeout(update,0)); update();
    }
    if($('grade-rows')){
        $('calculate-grade').addEventListener('click',()=>{
            const rows=[...document.querySelectorAll('.rowfields')].map(r=>[r.querySelector('.grade-name').value.trim(),r.querySelector('.grade-mark').value,r.querySelector('.grade-credit').value]);
            if(!rows.length || rows.some(([n,m,c])=>!n||m.trim()===''||!Number.isFinite(+m)||+m<0||+m>100||!Number.isInteger(+c)||+c<1||+c>10)){
                $('grade-chart').innerHTML=''; $('grade-insight').textContent='Correct the inputs and calculate again.'; $('grade-export').disabled=true; $('avg-mark').textContent='—'; $('grade-letter').textContent='—'; $('grade-gpa').textContent='—'; $('grade-detail').innerHTML=''; return;
            }
            const items=rows.map(([n,m])=>[n,+m]); bars('grade-chart',items,100,'%');
            const best=items.reduce((a,b)=>b[1]>a[1]?b:a),low=items.reduce((a,b)=>b[1]<a[1]?b:a);
            $('grade-insight').textContent=`${$('student-alias').value || 'Demo student'} · ${$('semester').value} · Highest: ${best[0]} (${best[1]}%). Lowest: ${low[0]} (${low[1]}%).`;
        });
        $('reset-grades').addEventListener('click',()=>{$('grade-chart').innerHTML='';$('grade-insight').textContent='Calculate results to see highest and lowest marks.';});
        $('print-report').addEventListener('click',()=>window.print());
    }
    if($('auto-monitor')){
        $('auto-monitor').addEventListener('click',()=>{
            const b=$('auto-monitor'); if(monitorTimer){clearInterval(monitorTimer);monitorTimer=null;}else{simulateMonitor();monitorTimer=setInterval(simulateMonitor,1600);}
            b.textContent=monitorTimer?'Pause live simulation':'Start live simulation'; b.setAttribute('aria-pressed',String(!!monitorTimer));
        });
        $('calc-bandwidth').addEventListener('click',()=>{
            const mb=$('page-size'),views=$('monthly-visits'); if(!mb.checkValidity()||!views.checkValidity()){ $('bandwidth-answer').textContent='Enter valid page size and view count.';return; }
            $('bandwidth-answer').textContent=`Estimated transfer: ${(Number(mb.value)*Number(views.value)/1000).toFixed(2)} GB/month (decimal GB). Actual traffic depends on caching and assets.`;
        });
    }
    $('contact-message')?.addEventListener('input',()=>{$('message-count').textContent=$('contact-message').value.length+' / 500 characters';});
    $('contact-form')?.addEventListener('reset',()=>{$('message-count').textContent='0 / 500 characters';});
    $('budget-form')?.addEventListener('submit',e=>{
        e.preventDefault(); const v=id=>Number($(id).value);
        const parts=[['Tuition after discount',v('tuition')*(1-v('scholarship')/100)],['Transport',v('transport')*v('months')],['Internet',v('internet')*v('months')],['Materials',v('materials')]];
        const total=parts.reduce((a,b)=>a+b[1],0); $('budget-total').textContent='$'+total.toFixed(2); bars('budget-chart',parts,total,' USD');
    });
    $('study-form')?.addEventListener('submit',e=>{
        e.preventDefault(); const hours=Number($('weekly-hours').value),project=hours*Number($('project-share').value)/100, courses=Number($('courses').value),days=Number($('study-days').value);
        $('study-summary').textContent=`${(hours/days).toFixed(1)} hours/day · ${((hours-project)/courses).toFixed(1)} hours/course/week · ${project.toFixed(1)} project hours/week.`;
        bars('study-chart',[['Course study',hours-project],['Final project',project]],hours,' h');
    });
    $('quiz-form')?.addEventListener('submit',e=>{
        e.preventDefault(); const f=new FormData(e.target); const answers=[0,1,1,2,1];const score=answers.filter((a,i)=>Number(f.get('q'+i))===a).length;
        $('quiz-result').textContent=`Score: ${score}/5 (${score*20}%). ${score===5?'Excellent! You understand the core ideas.':'Review index.html, CSS, browser processing, Netlify and secret protection.'}`;
    });
    if($('defense-checks')){
        const checks=[...$('defense-checks').querySelectorAll('input')];const saved=safeJson('alpha_defense',[]);checks.forEach(c=>c.checked=saved.includes(c.value));
        function update(save){const done=checks.filter(c=>c.checked).map(c=>c.value);$('defense-progress').value=done.length;$('defense-label').textContent=done.length+' / 7 complete';if(save)store('alpha_defense',done);}
        checks.forEach(c=>c.addEventListener('change',()=>update(true)));update(false);
    }
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        document.querySelectorAll('[data-count]').forEach(el=>{const end=Number(el.dataset.count),text=el.textContent.trim(),suffix=text.endsWith('%')?'%':text.endsWith('+')?'+':'';const t=performance.now();function tick(now){const f=Math.min(1,(now-t)/850);el.textContent=f===1?text:Math.round(end*f)+suffix;if(f<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});
    }
}
document.addEventListener('DOMContentLoaded',setupV2);
