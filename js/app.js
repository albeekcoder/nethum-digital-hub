/* =========================================================
   NETHUM DIGITAL HUB — js/app.js
   React 18 (UMD) + htm بدون خطوة بناء.
   تنقّل بمستويين: المشروع ثم القسم، بمسار واحد وزر رجوع.
   ========================================================= */

(function () {
  'use strict';

  var root = document.getElementById('root');
  var React = window.React;
  var ReactDOM = window.ReactDOM;

  if (!React || !ReactDOM || !window.htm) {
    root.innerHTML = '<p class="boot">تعذّر تحميل الواجهة. تحقّق من الاتصال ثم أعد تحميل الصفحة.</p>';
    return;
  }
  if (!window.HUB_DATA) {
    root.innerHTML = '<p class="boot">تعذّر تحميل بيانات المشاريع (js/projects.js).</p>';
    return;
  }

  var html = htm.bind(React.createElement);
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useMemo = React.useMemo;
  var useCallback = React.useCallback;
  var useRef = React.useRef;

  var DATA = window.HUB_DATA;
  var FAV_KEY = 'nethum-hub:favorites:v1';
  var RECENT_KEY = 'nethum-hub:recent:v1';

  var STATUS = {
    live: { label: 'متاح', mod: 'live' },
    dev: { label: 'قيد التطوير', mod: 'dev' },
    soon: { label: 'قريبًا', mod: 'soon' }
  };
  var CHECK = {
    live: { label: 'مفحوص', mod: 'ok' },
    route: { label: 'مسار داخلي', mod: 'soft' },
    repo: { label: 'مستودع', mod: 'soft' }
  };

  var ICONS = {
    mark: ['M12 3l9 5-9 5-9-5z', 'M3 13l9 5 9-5'],
    search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'M21 21l-4.3-4.3'],
    star: ['M12 3.6l2.6 5.3 5.8.9-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.9z'],
    clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7.5V12l3 2'],
    close: ['M6 6l12 12', 'M18 6L6 18'],
    arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
    external: ['M14 5h5v5', 'M19 5l-7 7', 'M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4'],
    grid: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
    globe: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M3.5 12h17', 'M12 3c2.6 3 2.6 15 0 18', 'M12 3c-2.6 3-2.6 15 0 18'],
    layers: ['M12 3l9 5-9 5-9-5z', 'M3 13l9 5 9-5', 'M3 17l9 5 9-5'],
    book: ['M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5z', 'M8 3v18'],
    gamepad: ['M7.5 7h9a4.5 4.5 0 0 1 0 11h-9a4.5 4.5 0 0 1 0-11Z', 'M9 10.5v3', 'M7.5 12h3', 'M15.5 11h.01', 'M17.5 13.5h.01'],
    spark: ['M12 3l1.9 5.4 5.4 1.9-5.4 1.9L12 17.6l-1.9-5.4L4.7 10.3l5.4-1.9z'],
    tool: ['M14 4l6 6-4.5 4.5-6-6z', 'M9.5 8.5L4 14v6h6l5.5-5.5'],
    rocket: ['M12 3c3 2 5 5 5 9l-5 4-5-4c0-4 2-7 5-9Z', 'M12 12v.01', 'M7 17l-2 4 4-2', 'M17 17l2 4-4-2'],
    puzzle: ['M10 4h4v2a2 2 0 1 0 4 0h2v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z'],
    link: ['M9.5 14.5l5-5', 'M11 6.5L12.5 5a4 4 0 1 1 5.7 5.7L16.5 12', 'M13 17.5L11.5 19a4 4 0 1 1-5.7-5.7L7.5 12']
  };

  /* ---------- أدوات مساعدة ---------- */
  function readStore(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* التخزين المحلي قد يكون معطّلًا، والتجربة تكمل بدونه */
    }
  }

  function projectById(id) {
    for (var i = 0; i < DATA.projects.length; i++) {
      if (DATA.projects[i].id === id) return DATA.projects[i];
    }
    return null;
  }

  function linkCount(project) {
    return project.sections.reduce(function (n, s) { return n + s.links.length; }, 0);
  }

  function totalSections() {
    return DATA.projects.reduce(function (n, p) { return n + p.sections.length; }, 0);
  }

  function totalLinks() {
    return DATA.projects.reduce(function (n, p) { return n + linkCount(p); }, 0);
  }

  function hashFor(levels) {
    if (!levels.length) return window.location.pathname + window.location.search;
    var last = levels[levels.length - 1];
    return '#/' + last.p + (last.s ? '/' + last.s : '');
  }

  function parseHash() {
    var raw = window.location.hash.replace(/^#\/?/, '');
    if (!raw) return [];
    var parts = raw.split('/');
    var project = projectById(decodeURIComponent(parts[0]));
    if (!project) return [];
    if (!parts[1]) return [{ p: project.id, s: null }];
    var sectionId = decodeURIComponent(parts[1]);
    var exists = project.sections.some(function (s) { return s.id === sectionId; });
    return exists
      ? [{ p: project.id, s: null }, { p: project.id, s: sectionId }]
      : [{ p: project.id, s: null }];
  }

  function searchAll(query) {
    var q = query.toLowerCase();
    var out = [];
    DATA.projects.forEach(function (p) {
      var hay = (p.name + ' ' + p.tag + ' ' + p.desc + ' ' + (p.domain || '')).toLowerCase();
      if (hay.indexOf(q) > -1) out.push({ kind: 'project', project: p });
      p.sections.forEach(function (s) {
        var titleHit = (s.title + ' ' + (s.desc || '')).toLowerCase().indexOf(q) > -1;
        var linkHit = s.links.some(function (l) { return l.label.toLowerCase().indexOf(q) > -1; });
        if (titleHit || linkHit) out.push({ kind: 'section', project: p, section: s });
      });
    });
    return out.slice(0, 30);
  }

  /* ---------- عناصر صغيرة ---------- */
  function Aurora() {
    return html`<div class="aurora" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span></div>`;
  }

  function Icon(props) {
    var paths = ICONS[props.name] || ICONS.grid;
    var size = props.size || 20;
    return html`<svg class=${'ico ' + (props.className || '')} width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${paths.map(function (d, i) { return html`<path key=${i} d=${d} />`; })}
    </svg>`;
  }

  function StatusPill(props) {
    var s = STATUS[props.status] || STATUS.dev;
    return html`<span class=${'pill pill--' + s.mod}>${s.label}</span>`;
  }

  function ProjectCard(props) {
    var p = props.project;
    return html`<div class="card" style=${{ '--i': props.index }}>
      <button class="card-fav" type="button" title=${props.isFav ? 'إزالة من المفضلة' : 'أضف إلى المفضلة'} aria-pressed=${props.isFav ? 'true' : 'false'}
        onClick=${function (e) { e.stopPropagation(); props.onFav(p.id); }}>
        <${Icon} name="star" size=${16} className=${props.isFav ? 'is-on' : ''} />
      </button>
      <button class="card-main" type="button" onClick=${function () { props.onOpen(p.id); }}>
        <span class="card-icon"><${Icon} name=${p.icon} size=${26} /></span>
        <span class="card-name">${p.name}</span>
        <span class="card-tag">${p.tag}</span>
        <span class="card-foot">
          <${StatusPill} status=${p.status} />
          <span class="card-count">${p.sections.length} أقسام · ${linkCount(p)} روابط</span>
        </span>
      </button>
    </div>`;
  }

  /* ---------- مستوى المشروع ---------- */
  function ProjectView(props) {
    var p = props.project;
    return html`<div>
      <div class="pv-head">
        <span class="pv-icon"><${Icon} name=${p.icon} size=${28} /></span>
        <div>
          <h2 class="pv-name">${p.name}</h2>
          <p class="pv-tag">${p.tag}</p>
        </div>
      </div>
      <p class="pv-desc">${p.desc}</p>
      <div class="pv-meta">
        <${StatusPill} status=${p.status} />
        ${p.domain ? html`<span class="meta-chip" dir="ltr">${p.domain}</span>` : null}
        <span class="meta-chip">${p.sections.length} أقسام</span>
        <span class="meta-chip">${linkCount(p)} روابط</span>
      </div>
      <div class="pv-actions">
        ${p.url ? html`<a class="btn" href=${p.url} target="_blank" rel="noopener noreferrer">فتح المشروع<${Icon} name="external" size=${15} /></a>` : null}
        <button class="btn btn--ghost" type="button" onClick=${function () { props.onFav(p.id); }}>
          <${Icon} name="star" size=${15} className=${props.isFav ? 'is-on' : ''} />
          ${props.isFav ? 'في المفضلة' : 'أضف للمفضلة'}
        </button>
      </div>
      <div class="sections">
        ${p.sections.map(function (s) {
          return html`<button key=${s.id} type="button" class="sbtn" onClick=${function () { props.onSection(p.id, s.id); }}>
            <span class="s-title">${s.title}</span>
            <span class="s-sub">${s.links.length ? s.links.length + ' روابط' : 'داخل الموقع'}</span>
          </button>`;
        })}
      </div>
    </div>`;
  }

  /* ---------- مستوى القسم ---------- */
  function SectionView(props) {
    var p = props.project;
    var s = props.section;
    return html`<div>
      <h3 class="sv-title">${s.title}</h3>
      ${s.desc ? html`<p class="sv-desc">${s.desc}</p>` : null}
      ${s.links.length
        ? html`<div class="links">
            ${s.links.map(function (l, i) {
              var c = CHECK[l.check] || CHECK.live;
              return html`<a key=${i} class="link" href=${l.url} target="_blank" rel="noopener noreferrer">
                <${Icon} name="link" size=${16} />
                <span class="l-name">${l.label}</span>
                <span class=${'check' + (c.mod === 'ok' ? ' check--ok' : '')}>${c.label}</span>
                <span class="l-url">${l.url.replace(/^https?:\/\//, '')}</span>
                <${Icon} name="external" size=${15} />
              </a>`;
            })}
          </div>`
        : html`<div class="empty">هاد القسم ما فيه روابط خارجية منشورة.</div>`}
      ${s.note ? html`<p class="note">${s.note}</p>` : null}
      ${!s.links.length && p.url
        ? html`<div class="pv-actions">
            <a class="btn" href=${p.url} target="_blank" rel="noopener noreferrer">فتح ${p.domain || p.name}<${Icon} name="external" size=${15} /></a>
          </div>`
        : null}
    </div>`;
  }

  /* ---------- النافذة ---------- */
  function Modal(props) {
    var stack = props.stack;
    var level = stack[stack.length - 1];
    var project = projectById(level.p);
    if (!project) return null;
    var section = level.s
      ? project.sections.filter(function (s) { return s.id === level.s; })[0]
      : null;

    return html`<div class="overlay" onMouseDown=${function (e) { if (e.target === e.currentTarget) props.onClose(); }}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${project.name}>
        <div class="sheet-top">
          <button class="icon-btn" type="button" onClick=${props.onClose} aria-label="إغلاق"><${Icon} name="close" size=${18} /></button>
          <div class="sheet-crumbs">
            <button type="button" class="crumb" onClick=${stack.length > 1 ? props.onBack : props.onClose}>${project.name}</button>
            ${section ? html`<span class="crumb-sep">›</span><span class="crumb crumb--now">${section.title}</span>` : null}
          </div>
          ${stack.length > 1
            ? html`<button class="back-btn" type="button" onClick=${props.onBack}><${Icon} name="arrow" size=${16} />رجوع</button>`
            : html`<span class="top-ghost"></span>`}
        </div>
        <div class="sheet-body">
          ${section
            ? html`<${SectionView} project=${project} section=${section} />`
            : html`<${ProjectView} project=${project} onSection=${props.onSection} isFav=${props.isFav(project.id)} onFav=${props.onFav} />`}
        </div>
      </div>
    </div>`;
  }

  /* ---------- التطبيق ---------- */
  function App() {
    var stackState = useState(parseHash);
    var stack = stackState[0];
    var setStack = stackState[1];

    var queryState = useState('');
    var query = queryState[0];
    var setQuery = queryState[1];

    var filterState = useState('all');
    var filter = filterState[0];
    var setFilter = filterState[1];

    var favOnlyState = useState(false);
    var favOnly = favOnlyState[0];
    var setFavOnly = favOnlyState[1];

    var favsState = useState(function () { return readStore(FAV_KEY, []); });
    var favs = favsState[0];
    var setFavs = favsState[1];

    var recentState = useState(function () { return readStore(RECENT_KEY, []); });
    var recent = recentState[0];
    var setRecent = recentState[1];

    var stackRef = useRef(stack);
    stackRef.current = stack;

    useEffect(function () { writeStore(FAV_KEY, favs); }, [favs]);
    useEffect(function () { writeStore(RECENT_KEY, recent); }, [recent]);

    useEffect(function () {
      function onPop() { setStack(parseHash()); }
      window.addEventListener('popstate', onPop);
      window.addEventListener('hashchange', onPop);
      return function () {
        window.removeEventListener('popstate', onPop);
        window.removeEventListener('hashchange', onPop);
      };
    }, [setStack]);

    useEffect(function () {
      document.body.style.overflow = stack.length ? 'hidden' : '';
      return function () { document.body.style.overflow = ''; };
    }, [stack.length]);

    var openLevels = useCallback(function (levels, push) {
      setStack(levels);
      try {
        if (push) window.history.pushState({ levels: levels }, '', hashFor(levels));
        else window.history.replaceState({}, '', hashFor(levels));
      } catch (e) {
        /* المتصفح قد يمنع تعديل السجل، والتنقل يكمل داخل التطبيق */
      }
    }, [setStack]);

    var remember = useCallback(function (id) {
      setRecent(function (prev) {
        var next = [{ id: id, at: Date.now() }].concat(prev.filter(function (r) { return r.id !== id; }));
        return next.slice(0, 5);
      });
    }, [setRecent]);

    var openProject = useCallback(function (id) {
      remember(id);
      openLevels([{ p: id, s: null }], true);
    }, [openLevels, remember]);

    var openSection = useCallback(function (pid, sid) {
      remember(pid);
      openLevels([{ p: pid, s: null }, { p: pid, s: sid }], true);
    }, [openLevels, remember]);

    var back = useCallback(function () {
      var current = stackRef.current;
      openLevels(current.slice(0, Math.max(1, current.length - 1)), false);
    }, [openLevels]);

    var close = useCallback(function () { openLevels([], false); }, [openLevels]);

    useEffect(function () {
      function onKey(e) {
        if (e.key !== 'Escape') return;
        if (!stackRef.current.length) return;
        if (stackRef.current.length > 1) back();
        else close();
      }
      window.addEventListener('keydown', onKey);
      return function () { window.removeEventListener('keydown', onKey); };
    }, [back, close]);

    var toggleFav = useCallback(function (id) {
      setFavs(function (prev) {
        return prev.indexOf(id) > -1
          ? prev.filter(function (x) { return x !== id; })
          : prev.concat([id]);
      });
    }, [setFavs]);

    var q = query.trim();
    var results = useMemo(function () { return q.length >= 2 ? searchAll(q) : null; }, [q]);

    var visible = useMemo(function () {
      return DATA.projects.filter(function (p) {
        if (filter !== 'all' && p.status !== filter) return false;
        if (favOnly && favs.indexOf(p.id) === -1) return false;
        if (q.length >= 2) {
          var hay = (p.name + ' ' + p.tag + ' ' + p.desc + ' ' + (p.domain || '')).toLowerCase();
          return hay.indexOf(q.toLowerCase()) > -1;
        }
        return true;
      });
    }, [filter, favOnly, favs, q]);

    var recentProjects = recent
      .map(function (r) { return projectById(r.id); })
      .filter(function (p) { return !!p; });

    var isFav = function (id) { return favs.indexOf(id) > -1; };

    return html`<${React.Fragment}>
      <${Aurora} />
      <div class="wrap">
        <header class="topbar">
          <div class="brand">
            <span class="mark"><${Icon} name="mark" size=${24} /></span>
            <div>
              <div class="brand-name">NETHUM DIGITAL</div>
              <div class="brand-tag">بوابة المشاريع</div>
            </div>
          </div>
          <div class="chips">
            <span class="chip"><b>${DATA.projects.length}</b> مشاريع</span>
            <span class="chip"><b>${totalSections()}</b> أقسام</span>
            <span class="chip"><b>${totalLinks()}</b> روابط</span>
          </div>
        </header>

        <section class="hero">
          <h1>${DATA.tagline}</h1>
          <p>كل مشاريع نيثوم الرقمية في بوابة واحدة: منظومة nethumk.cv، الموقع التعريفي، الأكاديمية، مكتبة الألعاب، وأدوات الويب.</p>
        </section>

        <div class="toolbar">
          <label class="search">
            <${Icon} name="search" size=${18} />
            <input type="search" value=${query} aria-label="بحث" placeholder="ابحث في المشاريع والأقسام والروابط"
              onInput=${function (e) { setQuery(e.target.value); }} />
            ${query ? html`<button class="clear" type="button" onClick=${function () { setQuery(''); }}>مسح</button>` : null}
          </label>
          <div class="filters">
            ${['all', 'live', 'dev', 'soon'].map(function (key) {
              var text = key === 'all' ? 'الكل' : STATUS[key].label;
              return html`<button key=${key} type="button" class=${'fbtn' + (filter === key ? ' is-on' : '')}
                onClick=${function () { setFilter(key); }}>${text}</button>`;
            })}
            <button type="button" class=${'fbtn fav' + (favOnly ? ' is-on' : '')} onClick=${function () { setFavOnly(!favOnly); }}>
              <${Icon} name="star" size=${14} />المفضلة
            </button>
          </div>
        </div>

        ${recentProjects.length ? html`<div class="recents">
          <${Icon} name="clock" size=${14} />
          <span>آخر ما فُتح:</span>
          ${recentProjects.map(function (p) {
            return html`<button key=${p.id} type="button" onClick=${function () { openProject(p.id); }}>${p.name}</button>`;
          })}
        </div>` : null}

        ${results
          ? html`<div>
              <div class="sec-head"><h2>نتائج البحث (${results.length})</h2><span class="line"></span></div>
              ${results.length
                ? html`<div class="results">
                    ${results.map(function (r, i) {
                      var p = r.project;
                      var isSection = r.kind === 'section';
                      return html`<button key=${i} class="result" type="button"
                        onClick=${function () { isSection ? openSection(p.id, r.section.id) : openProject(p.id); }}>
                        <span class="kind">${isSection ? 'قسم' : 'مشروع'}</span>
                        <span>
                          <span class="r-name">${isSection ? r.section.title : p.name}</span>
                          <span class="r-sub"> · ${p.name}${isSection ? ' · ' + r.section.links.length + ' روابط' : ' · ' + p.sections.length + ' أقسام'}</span>
                        </span>
                      </button>`;
                    })}
                  </div>`
                : html`<div class="empty">ما في نتائج مطابقة. جرّب كلمة أقصر.</div>`}
            </div>`
          : html`<div class="grid">
              ${visible.map(function (p, i) {
                return html`<${ProjectCard} key=${p.id} project=${p} index=${i} isFav=${isFav(p.id)} onOpen=${openProject} onFav=${toggleFav} />`;
              })}
            </div>`}

        ${!results && !visible.length ? html`<div class="empty">ما في مشاريع بهذا الفلتر.</div>` : null}

        <div class="sec-head"><h2>قريبًا في Nethum Digital</h2><span class="line"></span></div>
        <div class="soon">
          ${DATA.soon.map(function (s, i) {
            var st = s.status ? (STATUS[s.status] || STATUS.soon) : null;
            return html`<div class="soon-item" key=${i}>
              <b>${s.title}</b>
              ${st ? html`<span class=${'pill pill--' + st.mod}>${st.label}</span>` : null}
              <span class="soon-desc">${s.desc}</span>
            </div>`;
          })}
        </div>

        <footer class="foot">
          <span>NETHUM DIGITAL · غزة، فلسطين</span>
          <span class="legend">
            <i>مفحوص: فُتح الرابط فعليًا</i>
            <i>· مسار داخلي: hash داخل تطبيق</i>
            <i>· مستودع: مؤكد على GitHub</i>
          </span>
          <span>آخر تحديث: ${DATA.updated}</span>
        </footer>
      </div>

      ${stack.length
        ? html`<${Modal} stack=${stack} onBack=${back} onClose=${close} onSection=${openSection} onFav=${toggleFav} isFav=${isFav} />`
        : null}
    <//>`;
  }

  ReactDOM.createRoot(root).render(html`<${App} />`);
})();
