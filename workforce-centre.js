(() => {
  'use strict';
  const projects = [
    ['EPHINTA','demtaiwo1-eng/Winning-game-','Principal Full-Stack Engineer','Finance & events'],
    ['Masses Coalition — public site','demtaiwo1-eng/massescoalitionfornigeria.github.io','Principal Product UI/UX Designer','Media & civic'],
    ['Masses Coalition — news service','demtaiwo1-eng/masses-coalition-of-nigeria-news','Principal Backend & Database Engineer','Media & civic'],
    ['Masses Coalition — platform','demtaiwo1-eng/massescoalitionfornigeria','Principal Full-Stack Engineer','Media & civic'],
    ['STEM — audio engine/API','demtaiwo1-eng/Stem','Audio Systems & Backend Engineer','Audio & education'],
    ['Amala & Palm Wine Festival','demtaiwo1-eng/amalaandpalmwinefestival.github.io','Principal Full-Stack Engineer','Events & commerce'],
    ['STEM — Engineering Room','demtaiwo1-eng/stem.github.io','Mobile & Offline Systems Engineer','Audio & education'],
    ['Sarafadeen Alli — backend','demtaiwo1-eng/sharafadeenalli','Data & Intelligence Engineer','Civic intelligence'],
    ['Sarafadeen Alli — dashboard','demtaiwo1-eng/sharafadeenalli.github.io','Principal Product UI/UX Designer','Civic intelligence'],
    ['Bimbo Adekanmbi — platform','demtaiwo1-eng/bimboadekanmbi','Principal Full-Stack Engineer','Business websites'],
    ['Bimbo Adekanmbi — public site','demtaiwo1-eng/bimboadekanmbi.github.io','Principal Product UI/UX Designer','Business websites'],
    ['DonFedRep — application','demtaiwo1-eng/donfedrep','Principal Full-Stack Engineer','Civic services'],
    ['DonFedRep — public site','demtaiwo1-eng/donfedrep.github.io','Accessibility & Frontend Engineer','Civic services'],
    ['MacJohnzon Holiday Travels','demtaiwo1-eng/macjohnzonholidaytravels','Booking & Integration Engineer','Travel'],
    ['ONEC — backend and database','demtaiwo1-eng/electiononline','Election Systems Architect','Election technology'],
    ['ONEC — national dashboard','demtaiwo1-eng/electiononline.github.io','Election Operations & UI Engineer','Election technology'],
    ['Igbajo Polytechnic Annex — application','demtaiwo1-eng/igbajopolytechnicsannex','Education Systems Engineer','Education'],
    ['Igbajo Polytechnic Annex — public site','demtaiwo1-eng/igbajopolytechnicsannex.github.io','Accessibility & Frontend Engineer','Education'],
    ['Boatswain Group','boatswaingroup/boatswaingroup.github.io','Principal Full-Stack Engineer','Business operations']
  ];
  const agents = [
    ['AI Director of Engineering','Portfolio leadership, assignment, risk and delivery reporting','director-engineering'],
    ['Chief Software Architect','System architecture, scale, integration boundaries and standards','chief-architect'],
    ['Principal Backend & Database Engineer','APIs, data models, migrations, persistence and integrity','backend-data'],
    ['Chief Cybersecurity Engineer','Threat models, permissions, secrets and security testing','cybersecurity'],
    ['Principal Full-Stack Engineer','End-to-end application implementation and integration','fullstack'],
    ['Principal Product UI/UX Designer','User journeys, interface systems, accessibility and usability','product-design'],
    ['Director of Quality Assurance','Test strategy, automation, regression and release evidence','qa-director'],
    ['DevOps & Reliability Engineer','CI/CD, deployments, monitoring, backups and recovery','devops-sre'],
    ['Domain Systems Specialist','Project-specific workflows and acceptance criteria','domain-specialist'],
    ['API & Systems Integration Engineer','Partner APIs, webhooks and interoperability','api-integration'],
    ['Mobile & Offline Systems Engineer','Mobile workflows, offline data and secure synchronisation','mobile-offline'],
    ['Data & Intelligence Engineer','Analytics, dashboards, anomaly detection and reporting','data-intelligence']
  ];
  const root = document.querySelector('#portalContent');
  const nav = document.querySelector('.main-nav');
  if (!root || !nav || document.querySelector('[data-view="workforce"]')) return;
  const style = document.createElement('style');
  style.textContent = '.wf-wrap{display:grid;gap:18px;color:var(--text,#e7edf3)}.wf-hero{display:flex;justify-content:space-between;gap:16px;padding:22px;border:1px solid var(--line,#29404e);border-radius:16px;background:linear-gradient(135deg,#123d50,#0a1f2e)}.wf-kicker{font-size:11px;letter-spacing:.13em;font-weight:800;color:#80d7c5}.wf-hero h2{margin:8px 0;color:#fff;font-size:25px}.wf-hero p{margin:0;max-width:760px;color:#c3d3dc;line-height:1.5}.wf-status,.wf-chip{display:inline-flex;border:1px solid #46616f;border-radius:999px;padding:5px 9px;font-size:10px;color:#a8d7d0;font-weight:800}.wf-status{white-space:nowrap}.wf-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.wf-metric,.wf-panel,.wf-card{border:1px solid var(--line,#29404e);border-radius:13px;background:var(--card,#102a3a)}.wf-metric{padding:15px}.wf-metric strong{display:block;font-size:26px}.wf-metric span,.wf-muted{font-size:12px;color:var(--muted,#9bb0bd);line-height:1.5}.wf-tabs,.wf-links{display:flex;gap:8px;flex-wrap:wrap}.wf-tab{border:1px solid var(--line,#29404e);border-radius:999px;background:transparent;color:var(--text,#e7edf3);padding:9px 13px;cursor:pointer;font-weight:700}.wf-tab[aria-selected=true]{background:#1d5961;border-color:#3c8a83;color:#fff}.wf-panel{padding:17px}.wf-panel h3{margin:0 0 6px;font-size:17px}.wf-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin-top:14px}.wf-card{padding:14px}.wf-card h4{margin:7px 0;font-size:14px}.wf-card p{margin:5px 0 10px;font-size:12px;color:var(--muted,#9bb0bd);line-height:1.45}.wf-card a,.wf-links a{color:#85d9cb;text-decoration:none;font-size:12px;font-weight:700}.wf-card a:hover,.wf-links a:hover{text-decoration:underline}.wf-alert{border-left:3px solid #e5ad58;background:rgba(229,173,88,.09);padding:13px 15px;border-radius:8px;font-size:12px;line-height:1.5}.wf-table-wrap{overflow:auto}.wf-table{width:100%;border-collapse:collapse;min-width:650px;font-size:12px}.wf-table th,.wf-table td{text-align:left;padding:10px;border-bottom:1px solid var(--line,#29404e)}.wf-table th{color:var(--muted,#9bb0bd);font-size:10px}.wf-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:14px 0}.wf-step{border:1px solid var(--line,#29404e);border-radius:10px;padding:12px;font-size:12px;font-weight:700}.wf-empty{padding:24px;text-align:center;border:1px dashed var(--line,#49606e);border-radius:12px;color:var(--muted,#9bb0bd)}@media(max-width:900px){.wf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.wf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.wf-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.wf-grid{grid-template-columns:1fr}.wf-hero{display:block}.wf-status{margin-top:12px}.wf-hero h2{font-size:21px}}';
  document.head.appendChild(style);
  const button = document.createElement('button');
  button.className = 'nav-item';
  button.dataset.view = 'workforce';
  button.innerHTML = '<span class="nav-icon">✦</span> AI Workforce';
  nav.appendChild(button);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const repoUrl = repo => 'https://github.com/' + repo;
  const assignmentIssues = {
    'demtaiwo1-eng/Winning-game-': 'https://github.com/demtaiwo1-eng/Winning-game-/issues/272',
    'demtaiwo1-eng/massescoalitionfornigeria.github.io': 'https://github.com/demtaiwo1-eng/massescoalitionfornigeria.github.io/issues/1',
    'demtaiwo1-eng/masses-coalition-of-nigeria-news': 'https://github.com/demtaiwo1-eng/masses-coalition-of-nigeria-news/issues/1',
    'demtaiwo1-eng/massescoalitionfornigeria': 'https://github.com/demtaiwo1-eng/massescoalitionfornigeria/issues/2',
    'demtaiwo1-eng/Stem': 'https://github.com/demtaiwo1-eng/Stem/issues/6',
    'demtaiwo1-eng/amalaandpalmwinefestival.github.io': 'https://github.com/demtaiwo1-eng/amalaandpalmwinefestival.github.io/issues/1',
    'demtaiwo1-eng/stem.github.io': 'https://github.com/demtaiwo1-eng/stem.github.io/issues/5',
    'demtaiwo1-eng/sharafadeenalli': 'https://github.com/demtaiwo1-eng/sharafadeenalli/issues/50',
    'demtaiwo1-eng/sharafadeenalli.github.io': 'https://github.com/demtaiwo1-eng/sharafadeenalli.github.io/issues/37',
    'demtaiwo1-eng/bimboadekanmbi': 'https://github.com/demtaiwo1-eng/bimboadekanmbi/issues/1',
    'demtaiwo1-eng/bimboadekanmbi.github.io': 'https://github.com/demtaiwo1-eng/bimboadekanmbi.github.io/issues/2',
    'demtaiwo1-eng/donfedrep': 'https://github.com/demtaiwo1-eng/donfedrep/issues/1',
    'demtaiwo1-eng/donfedrep.github.io': 'https://github.com/demtaiwo1-eng/donfedrep.github.io/issues/1',
    'demtaiwo1-eng/macjohnzonholidaytravels': 'https://github.com/demtaiwo1-eng/macjohnzonholidaytravels/issues/1',
    'demtaiwo1-eng/electiononline': 'https://github.com/demtaiwo1-eng/electiononline/issues/1',
    'demtaiwo1-eng/electiononline.github.io': 'https://github.com/demtaiwo1-eng/electiononline.github.io/issues/1',
    'demtaiwo1-eng/igbajopolytechnicsannex': 'https://github.com/demtaiwo1-eng/igbajopolytechnicsannex/issues/1',
    'demtaiwo1-eng/igbajopolytechnicsannex.github.io': 'https://github.com/demtaiwo1-eng/igbajopolytechnicsannex.github.io/issues/1',
    'boatswaingroup/boatswaingroup.github.io': 'https://github.com/boatswaingroup/boatswaingroup.github.io/issues/30'
  };
  const issueUrl = repo => assignmentIssues[repo] || (repoUrl(repo) + '/issues');
  function renderTab(tab) {
    if (tab === 'AI team') {
      return '<section class="wf-panel"><h3>12 specialist AI role profiles</h3><p class="wf-muted">Senior-practice benchmarks, not fabricated human CVs. The execution runtime is not yet connected.</p><div class="wf-grid">' + agents.map(a => '<article class="wf-card"><span class="wf-chip">' + esc(a[2]) + '</span><h4>' + esc(a[0]) + '</h4><p>' + esc(a[1]) + '</p><span class="wf-chip">ROLE PROFILE · RUNTIME PENDING</span></article>').join('') + '</div></section>';
    }
    if (tab === 'Projects') {
      return '<section class="wf-panel"><h3>Application portfolio</h3><p class="wf-muted">19 repositories inventoried from the two GitHub accounts currently connected.</p><div class="wf-grid">' + projects.map(p => '<article class="wf-card"><span class="wf-chip">' + esc(p[3]) + '</span><h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) + '</p><p><strong>Lead role:</strong> ' + esc(p[2]) + '</p><div class="wf-links"><a href="' + repoUrl(p[1]) + '" target="_blank" rel="noreferrer">Repository ↗</a><a href="' + issueUrl(p[1]) + '" target="_blank" rel="noreferrer">Workforce tickets ↗</a></div></article>').join('') + '</div></section>';
    }
    if (tab === 'Assignments') {
      return '<section class="wf-panel"><h3>Assignment register</h3><p class="wf-muted">Onboarding and technical-baseline tickets are queued in each repository. A ticket is not proof of agent execution.</p><div class="wf-table-wrap"><table class="wf-table"><thead><tr><th>PROJECT</th><th>ASSIGNED ROLE</th><th>STATUS</th><th>TICKET QUEUE</th></tr></thead><tbody>' + projects.map(p => '<tr><td>' + esc(p[0]) + '</td><td>' + esc(p[2]) + '</td><td><span class="wf-chip">QUEUED</span></td><td><a href="' + issueUrl(p[1]) + '" target="_blank" rel="noreferrer">Open ticket ↗</a></td></tr>').join('') + '</tbody></table></div></section>';
    }
    if (tab === 'Quality gates') {
      const steps = ['Scope & acceptance criteria','Isolated branch & code change','Build, lint & automated tests','Independent review & security check','Owner approval, merge & deployment'];
      return '<section class="wf-panel"><h3>Mandatory delivery gates</h3><p class="wf-muted">No assignment can be completed on the basis of generated code or an agent assertion alone.</p><div class="wf-steps">' + steps.map(s => '<div class="wf-step">' + esc(s) + '</div>').join('') + '</div><div class="wf-alert"><strong>Owner approval required:</strong> production releases, protected-branch merges, secrets and permission changes, destructive migrations, payment changes, personal-data changes and security-critical policy updates.</div><h3 style="margin-top:18px">Required evidence</h3><ul class="wf-muted"><li>Repository, branch, commit SHA and pull request URL</li><li>Exact test commands, CI workflow URL and pass/fail counts</li><li>Independent reviewer and review outcome</li><li>Security, privacy, accessibility and performance findings</li><li>Deployment state and owner approval reference</li></ul></section>';
    }
    if (tab === 'Reports') {
      return '<section class="wf-panel"><h3>Completion reports</h3><p class="wf-muted">Every report includes branch, commit, PR, files changed, test commands, CI evidence, reviewer, risks and deployment approval.</p><div class="wf-empty"><strong>No completed agent reports yet</strong><p>Assignments are queued. No autonomous execution has been reported or verified.</p></div></section>';
    }
    return '<section class="wf-panel"><h3>How the workforce operates</h3><p class="wf-muted">A shared engineering department with project-specific queues. Each project retains its own repository, secrets, data and production permissions.</p><div class="wf-steps">' + ['Register repository','Inspect & plan','Assign specialist','Implement in branch','Test & report'].map(s => '<div class="wf-step">' + s + '</div>').join('') + '</div><div class="wf-grid"><article class="wf-card"><h4>Project isolation</h4><p>Explicit repository allowlists and least privilege.</p></article><article class="wf-card"><h4>Independent review</h4><p>The implementing agent cannot approve its own changes.</p></article><article class="wf-card"><h4>Owner control</h4><p>You retain authority over production, permissions and sensitive operations.</p></article></div><div class="wf-links" style="margin-top:16px"><a href="https://github.com/demtaiwo1-eng/electiononline/blob/main/docs/SENIOR-AI-WORKFORCE-CHARTER.md" target="_blank" rel="noreferrer">Operating charter ↗</a><a href="https://github.com/demtaiwo1-eng/electiononline/blob/main/docs/AI-WORKFORCE-PROJECT-REGISTER.json" target="_blank" rel="noreferrer">Project register ↗</a></div></section>';
  }
  function show(tab) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item === button));
    const title = document.querySelector('#pageTitle');
    const subtitle = document.querySelector('#pageSubtitle');
    const crumb = document.querySelector('#crumbTitle');
    if (title) title.textContent = 'Senior AI Professional Workforce';
    if (subtitle) subtitle.textContent = 'Cross-project assignments, engineering delivery and independent quality control.';
    if (crumb) crumb.textContent = 'AI Workforce';
    const metrics = document.querySelector('.page-content > .metric-grid');
    const notice = document.querySelector('.page-content > .notice');
    const heading = document.querySelector('.page-heading');
    if (metrics) metrics.style.display = 'none';
    if (notice) notice.style.display = 'none';
    if (heading) heading.style.display = 'none';
    root.innerHTML = '<div class="wf-wrap"><div class="wf-hero"><div><div class="wf-kicker">CROSS-PROJECT ENGINEERING COMMAND</div><h2>Senior AI Professional Workforce</h2><p>One managed engineering department for your application portfolio. Specialist role profiles work to senior-practitioner standards, with independent review and your release approval.</p></div><span class="wf-status">MANAGED AUTONOMY</span></div><div class="wf-alert"><strong>Workforce centre:</strong> The private cross-project management centre is live. Sign in to manage projects, assign specialists and review delivery evidence. AI execution requires connecting the AI provider and GitHub tokens in its Setup page. <a href="https://senior-ai-workforce.hatchable.site" target="_blank" rel="noreferrer">Open private workforce centre ↗</a></div><div class="wf-metrics"><div class="wf-metric"><strong>12</strong><span>AI specialist role profiles</span></div><div class="wf-metric"><strong>19</strong><span>Repositories inventoried</span></div><div class="wf-metric"><strong>19</strong><span>Onboarding tickets opened</span></div><div class="wf-metric"><strong>0</strong><span>Agents currently executing</span></div></div><div class="wf-tabs" role="tablist" aria-label="Workforce sections">' + ['Overview','AI team','Projects','Assignments','Quality gates','Reports'].map(t => '<button class="wf-tab" type="button" data-wf-tab="' + t + '" aria-selected="' + (t === tab ? 'true' : 'false') + '">' + t + '</button>').join('') + '</div><div id="wf-tab-content">' + renderTab(tab) + '</div></div>';
    root.querySelectorAll('[data-wf-tab]').forEach(item => item.addEventListener('click', () => show(item.dataset.wfTab)));
  }
  button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    show('Overview');
    document.querySelector('#sidebar')?.classList.remove('open');
  });
})();