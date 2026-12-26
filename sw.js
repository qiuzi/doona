const PREFIX = `doona-shell:${self.registration.scope}:`;
// The page reads the same build from index.html, to tell whether this worker taking it over is a new build.
const BUILD = '86c0c5a5cdb6ec30';
const CACHE = PREFIX + BUILD;
const PRECACHE = ["assets/AddCircle-SV8T8Szj.js","assets/AddressMenu-NNHXLU8X.js","assets/AppearanceControls-B6pP24Jw.js","assets/AreaChart-lNCyP24B.js","assets/AreaCurve-DzGCv05e.js","assets/BackendConnect-DyGynV0i.js","assets/CardView-Cw_ytP9F.js","assets/ChainFields-D3CCtfyI.js","assets/Checkbox-B9k-red-.js","assets/CheckboxSet-D9LFH77S.js","assets/CodeEditor-BGiI2QIk.js","assets/ConditionRow-CCU_rLln.js","assets/Config-s5gi6r51.js","assets/Connections-BAuiMPT7.js","assets/CopyLine-057As6RS.js","assets/Coverage-D30C2GDp.js","assets/DaeCode-CeEV2GWy.js","assets/Delete-B82CPNvS.js","assets/DeviceScopeDialog-DoHljTQ3.js","assets/Diff-CroIdPbT.js","assets/Dns-CemXjjRo.js","assets/Dns-CsAXSf3H.css","assets/Donut-QF3Y0AHV.js","assets/Edit-D4xJYzXc.js","assets/Editors-B4ciM2fN.css","assets/Editors-DLe6q_Ok.js","assets/Events-x3WVGuAy.js","assets/FlagPicker-CqXQQ0VF.js","assets/Flows-CFNotQUH.css","assets/Flows-CdQqmslj.js","assets/GridList-CWdcXRO9.js","assets/ItemText-xI5-Hirj.js","assets/Login-l0p7KnFk.js","assets/Logs-H8kWvEeJ.js","assets/ManualFields-CmAmk6D-.js","assets/MissingData-DqVZJSuu.js","assets/ModeReadOnlyHint-BLFde_Qj.js","assets/NodePath-Bp7vN7V6.js","assets/Nodes-DrlExcyK.js","assets/Nodes-Dz09mbUJ.css","assets/NumberField-CWBPQVxY.js","assets/Overview-qjFQ3Bk6.js","assets/PageMissing-DB4OjBUx.js","assets/Policies-BdYKiXct.js","assets/Rules-CGm2ycSN.js","assets/SaveConfigDialog-DEutJens.js","assets/ScoreTable-CnLePbt-.js","assets/SearchDialog-CyOGgYPk.js","assets/SearchList-Dwbr9PA1.js","assets/SearchSelect-BVnkMGoW.js","assets/Segmented-uaxnFY22.js","assets/Select-Cum5gu_Q.js","assets/ServiceRulesDialog-Dwnafobf.js","assets/Settings-BVpmQMTB.css","assets/Settings-CFkSbIpW.js","assets/Snippet-BBM1H9F1.js","assets/Sparkline-LI4HtIS_.js","assets/SubscriptionFields-CmnGLDh1.js","assets/Table-BIwikAkW.js","assets/Tabs-Bq6cMXST.js","assets/Tag-CjKJO5Hp.js","assets/Trace-Cbx8VspW.js","assets/TwemojiCountryFlags-Bymva2JV.woff2","assets/Virtualizer-C9izJ_Zy.js","assets/WallpaperSettings-_gV6I2dY.js","assets/XhttpOptions-7DBlhQbs.js","assets/_commonjsHelpers-CXUWDbkB.js","assets/activity-MFHjuZt0.css","assets/activity-mO5c3H54.js","assets/antd-BTVob2XE.css","assets/arco-DnDQV30N.css","assets/array-C0VuvQyb.js","assets/auth-CjOTQm75.js","assets/catppuccin-CFfx8ddQ.css","assets/deviceAliases-DOoq6qbn.js","assets/diff-C25UP37Y.js","assets/duck-night-CbKHyiul.webp","assets/files-DYu_hH9N.js","assets/flows-D5nLGOMV.js","assets/fonts-C5_wsAqZ.css","assets/geodata-CvcFemyc.js","assets/geodataUpdate-rC0QfSZ4.js","assets/glass-CqM8ZcXO.css","assets/glass-CtBuKJYE.js","assets/gorges-dark-FlgXSNn1.webp","assets/gorges-light-DCWkLX37.webp","assets/groupFilters-CSSPH7dt.js","assets/halloween-Dfny7j3b.js","assets/halloween-e3DfiasY.css","assets/impact-B8feJDtJ.css","assets/index-BoDe4Faf.js","assets/index-CL6EsImH.css","assets/index-CRXe9Fmj.js","assets/index-DUM-iwa2.js","assets/kary-pGa0AxYi.css","assets/labels-BJTrcVHY.js","assets/lake-dark-B_VaUlAe.webp","assets/lake-light-oWll36-V.webp","assets/landing-aeHz9CsN.js","assets/lens-BMneTJKP.js","assets/limitHint-Ci_c3gle.js","assets/logo-CKC46m8V.svg","assets/logo-obi05X1B.svg","assets/match.worker-B2aIccpg.js","assets/nav-3izOYFhP.js","assets/nav-80GTZQN9.js","assets/nodes-CfLWmjZY.js","assets/nord-BE7QITf9.css","assets/outbounds-0YTeTDil.js","assets/paletteSheet-Vc0PGoNW.js","assets/paletteSheets-CCslFGCO.js","assets/policyText-zDApoovj.js","assets/probe-C0pMbhtU.js","assets/qiangguo-DzPztAUY.css","assets/recorder-BHyqDNp5.js","assets/rule-ohbEUMyU.js","assets/ruleText-CGnzdre3.js","assets/semi-DGpddBEP.css","assets/square-dark-CG0rwsS1.webp","assets/square-light-OU6dsCf9.webp","assets/subscriptionEntries-JMfo1jvP.js","assets/subscriptions-WgADVYpZ.js","assets/taishan-dark-BI3cd4fj.webp","assets/taishan-light-Dip0HmJZ.webp","assets/useBackendForm-ChebyN8m.js","assets/useCopyRecord-ClbRwJ2a.js","assets/useDismissed-jToZYyNr.js","assets/useGridSelectionCheckbox-DaRARnWz.js","assets/useQuickRule-CwftHiII.js","assets/vendor-editor-50h2cCk6.js","assets/vendor-react-64fcanlc.js","assets/wall-dark-DCO0xUUO.webp","assets/wall-light-BYfte2Bi.webp","assets/wallpaper-CEC7gitM.js","index.html"];
// Each language's catalogue and stylesheets in this build, cached only for a language a reader uses. A partial
// language's list holds the reference language's files too, since it loads them.
const LANGUAGES = {"zh-TW":["assets/fonts-tc-D9rvq3k7.css","assets/locale-zh-TW-activity-CmKdmCzm.js","assets/locale-zh-TW-core-BLjEL6i0.js","assets/locale-zh-TW-rest-BN6vJynz.js"],"zh-CN":["assets/fonts-sc-Dyn9aW84.css","assets/locale-zh-CN-activity-C4iRXNbR.js","assets/locale-zh-CN-core-q1kqnfPr.js","assets/locale-zh-CN-rest-gunY0VL6.js"],"en":["assets/locale-en-activity-Bh3dhTks.js","assets/locale-en-core-BqDtUu9Z.js","assets/locale-en-rest-CI2N9X7s.js"]};
// The mock backend's chunk, cached only for a page that runs on it.
const MOCK = ["assets/index-1X2gAGZf.js"];
const ROOT = new URL(self.registration.scope);

// A new build takes over on the next online load, including open dashboard tabs.
// Each build records when it was installed, so activation can tell the build it replaces from older ones.
const STAMP = new URL('__installed__', ROOT);
// index.html keeps its name across builds, so it is fetched past the HTTP cache: a caching proxy cannot hand the new
// build an old shell. A file under assets/ is named after its content hash, so the copy the page already loaded through
// the HTTP cache is the same file and is not downloaded again.
const precacheRequest = url => (url.startsWith('assets/') ? url : new Request(url, {cache: 'reload'}));
self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(cache => Promise.all([cache.addAll(PRECACHE.map(precacheRequest)), cache.put(STAMP, new Response(String(Date.now())))]))
      .then(() => self.skipWaiting())
  );
});
// A page loads its catalogue and backend before this worker controls it, so it reports the language it shows and
// whether it runs on the mock, to have them cached.
self.addEventListener('message', event => {
  if (event.data?.build === true) {
    event.ports[0]?.postMessage(BUILD);
    return;
  }
  const lang = event.data?.language;
  const files = [...(typeof lang === 'string' && Object.hasOwn(LANGUAGES, lang) ? LANGUAGES[lang] : []), ...(event.data?.mock === true ? MOCK : [])];
  if (!files.length) return;
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(files.map(async url => (await cache.match(url, {ignoreVary: true})) ?? cache.add(url)))));
});
// The build just replaced stays: tabs still showing it load their remaining chunks from it until reloaded.
self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const older = [];
      for (const key of await caches.keys()) {
        if (!key.startsWith(PREFIX) || key === CACHE) continue;
        const stamp = await (await caches.open(key)).match(STAMP);
        older.push({key, installed: stamp ? Number(await stamp.text()) : 0});
      }
      older.sort((a, b) => b.installed - a.installed);
      await Promise.all(older.slice(1).map(({key}) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

function hit(response) {
  if (!response) return Response.error();
  const headers = new Headers(response.headers);
  headers.set('x-doona-sw', 'hit');
  return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin || /\/api(?:\/|$)/.test(url.pathname) || !url.pathname.startsWith(ROOT.pathname)) return;
  if (url.pathname.startsWith(new URL('lite/', ROOT).pathname)) return;
  const navigation = request.mode === 'navigate';
  if (!navigation && !/^(assets|fonts|icons)\//.test(url.pathname.slice(ROOT.pathname.length))) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (navigation) {
        try {
          return await fetch(request);
        } catch {
          return hit(await cache.match(new URL('index.html', ROOT)));
        }
      }
      // A build file is the same for every requester, so a server's Vary: Origin must not turn a cached copy into a miss.
      const response = (await cache.match(request, {ignoreVary: true})) ?? (await caches.match(request, {ignoreVary: true}));
      if (response) return hit(response);
      const fresh = await fetch(request);
      // A host may answer a missing file with the page; caching that would keep the file missing once it is installed.
      if (fresh.ok && fresh.type === 'basic' && !fresh.redirected && !fresh.headers.get('content-type')?.includes('html'))
        await cache.put(request, fresh.clone()).catch(() => {});
      return fresh;
    })()
  );
});
