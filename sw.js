const PREFIX = `doona-shell:${self.registration.scope}:`;
// The page reads the same build from index.html, to tell whether this worker taking it over is a new build.
const BUILD = 'a619dd8acaf869e9';
const CACHE = PREFIX + BUILD;
const PRECACHE = ["assets/AddCircle-B9xgVrZb.js","assets/AppearanceControls-M_dSGkMW.js","assets/AreaChart-DlAUXHBJ.js","assets/AreaCurve-DQSHOSpG.js","assets/BackendText-SbnzneNM.js","assets/CardView-Uj6U0wSp.js","assets/ChainFields-Cg7b0CJb.js","assets/Checkbox-DORcYhlB.js","assets/CheckboxSet-Cu4kJAw-.js","assets/CodeEditor-BkcALN3F.js","assets/Config-BJfUHe6y.js","assets/Connections-DLwmHw0n.js","assets/Copy-Rks1Trgz.js","assets/Coverage-Drpl7l3Z.js","assets/DaeCode-DEjXqvav.js","assets/Delete-BLdQIW6V.js","assets/Dns-C-s2Y2Oz.js","assets/Dns-CsAXSf3H.css","assets/Donut-DglG83N9.js","assets/Editors-Cj1eD9ch.js","assets/Editors-rPgk_VZK.css","assets/Events-BYsdBgTl.js","assets/FlagPicker-BBXj9VhW.js","assets/Flows-CFNotQUH.css","assets/Flows-DSMHA1cc.js","assets/GridList-CNZh1DuM.js","assets/ItemText-Cz1qQGBc.js","assets/LinkOut-D1mbSh8K.js","assets/Login-DqUHTufj.js","assets/Logs-C4x_65Hi.js","assets/ManualFields-SX5pbjsP.js","assets/ModeReadOnlyHint-CS-UCXxk.js","assets/NodePath-CdaZDJj5.js","assets/Nodes-CDRr5leb.js","assets/Nodes-CM_U6MZ3.css","assets/NumberField-CPR8y_wQ.js","assets/Overview-CeXx1bku.js","assets/Policies-CkyYdfKo.js","assets/Rules-BG2h51tS.js","assets/SearchDialog-07cNXmjG.js","assets/SearchList-kPOyefMH.js","assets/SearchSelect-B5eRAj-8.js","assets/Select-DheALW7H.js","assets/Settings-BVpmQMTB.css","assets/Settings-DqIqkNN2.js","assets/Sparkline-C1HYqGsF.js","assets/SubscriptionFields-eSZ8WPyJ.js","assets/Table-4ADtgPy3.js","assets/Tabs-CbGnbtF0.js","assets/Tag-CwODaN3G.js","assets/TimeCell-CV4QKjfX.js","assets/Trace-Bw80QXre.js","assets/TwemojiCountryFlags-Bymva2JV.woff2","assets/Virtualizer-BEREvNFE.js","assets/WallpaperSettings-BNHOZdQa.js","assets/XhttpOptions-WvNpvd2D.js","assets/_commonjsHelpers-CXUWDbkB.js","assets/activity-C5nlO_mZ.js","assets/activity-Dh87vlBh.css","assets/antd-BTVob2XE.css","assets/arco-DnDQV30N.css","assets/array-C0VuvQyb.js","assets/auth-CvoPYtCh.js","assets/auth-D14hW2wJ.js","assets/catppuccin-CFfx8ddQ.css","assets/daeTokens-BVtuNnWZ.js","assets/deviceAliases-DDrdAgXy.js","assets/duck-night-CbKHyiul.webp","assets/files-Dt8K7QfP.js","assets/flows-MycTO7D8.js","assets/fonts-C5_wsAqZ.css","assets/geodata-CvcFemyc.js","assets/geodataUpdate-BHCM_uhi.js","assets/glass-BcMm4w7K.js","assets/glass-piYllnzE.css","assets/gorges-dark-FlgXSNn1.webp","assets/gorges-light-DCWkLX37.webp","assets/groupFilters-D39r1YaM.js","assets/halloween-Dfny7j3b.js","assets/halloween-e3DfiasY.css","assets/impact-B8feJDtJ.css","assets/index-CQHYBvmE.css","assets/index-DUM-iwa2.js","assets/index-DjO0cp4W.js","assets/ipLookup-BYorpVJi.css","assets/ipLookup-Bkmz2Ma6.js","assets/kary-pGa0AxYi.css","assets/labels-D8xxfRTQ.js","assets/lake-dark-B_VaUlAe.webp","assets/lake-light-oWll36-V.webp","assets/lens-BMneTJKP.js","assets/limitHint-CGqogsE2.js","assets/logo-CKC46m8V.svg","assets/logo-obi05X1B.svg","assets/match.worker-B2aIccpg.js","assets/nav-Cn7nadKC.js","assets/nav-m8fYyJlg.js","assets/nodes-Cwm3FASW.js","assets/nord-BE7QITf9.css","assets/outbounds-xr9lqkFl.js","assets/paletteSheet-Vc0PGoNW.js","assets/paletteSheets-Bf5fGVE_.js","assets/probe-DnfGja0t.js","assets/qiangguo-CTOUSOCk.css","assets/recorder-BHyqDNp5.js","assets/rule-BKv7vWoX.js","assets/semi-DGpddBEP.css","assets/square-dark-CG0rwsS1.webp","assets/square-light-OU6dsCf9.webp","assets/subscriptionEntries-j0SOmPjz.js","assets/taishan-dark-BI3cd4fj.webp","assets/taishan-light-Dip0HmJZ.webp","assets/useGridSelectionCheckbox-BNbAiy8z.js","assets/useQuickRule-q1b1Tkl5.js","assets/vendor-editor-50h2cCk6.js","assets/vendor-react-64fcanlc.js","assets/wall-dark-DCO0xUUO.webp","assets/wall-light-BYfte2Bi.webp","assets/wallpaper-CEC7gitM.js","index.html"];
// Each language's catalogue and stylesheets in this build, cached only for a language a reader uses. A partial
// language's list holds the reference language's files too, since it loads them.
const LANGUAGES = {"zh-TW":["assets/fonts-tc-D9rvq3k7.css","assets/locale-zh-TW-activity-DAO9yUTF.js","assets/locale-zh-TW-core-DSLH5ys5.js","assets/locale-zh-TW-rest-D32bZ8B1.js"],"zh-CN":["assets/fonts-sc-Dyn9aW84.css","assets/locale-zh-CN-activity-Doo9OU0L.js","assets/locale-zh-CN-core-CULXxthV.js","assets/locale-zh-CN-rest-hki0DRZt.js"],"en":["assets/locale-en-activity-CkSYycS6.js","assets/locale-en-core-5a8OPQiY.js","assets/locale-en-rest--9Hx5ufW.js"]};
// The mock backend's chunk, cached only for a page that runs on it.
const MOCK = ["assets/index-BSp2EUpa.js"];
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
        await cache.put(request, fresh.clone());
      return fresh;
    })()
  );
});
