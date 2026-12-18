const PREFIX = `doona-shell:${self.registration.scope}:`;
// The page reads the same build from index.html, to tell whether this worker taking it over is a new build.
const BUILD = '2558ba80264c8135';
const CACHE = PREFIX + BUILD;
const PRECACHE = ["assets/AddCircle-vBmrzUIr.js","assets/AddressMenu-CdK6Vz-f.js","assets/AppearanceControls-B0VdATKn.js","assets/AreaChart-Dv6qJVoU.js","assets/AreaCurve-DzGCv05e.js","assets/BackendConnect-B5YKbcBe.js","assets/BackendText-CgjBFEH5.js","assets/CardView-BFEFEUQc.js","assets/ChainFields-X6e6s9CJ.js","assets/Checkbox-C8HR6_rs.js","assets/CheckboxSet-Bnn96PHv.js","assets/CodeEditor-5zW7NkZH.js","assets/Config-Cf4weUg7.js","assets/Connections-_v7rStw6.js","assets/Coverage-BLv1Bv7J.js","assets/DaeCode-DEjXqvav.js","assets/Delete-BM-vGsmE.js","assets/Diff-CFSUykPq.js","assets/Dns-CVjgzjrz.js","assets/Dns-CsAXSf3H.css","assets/Donut-7qdSH9lz.js","assets/Editors-B4ciM2fN.css","assets/Editors-D4jKpzTS.js","assets/Events-C3A2bEt2.js","assets/FlagPicker-B1FbiKI9.js","assets/Flows-CFNotQUH.css","assets/Flows-DMKKfJKg.js","assets/GridList-B5bYm7At.js","assets/ItemText-BKWfChKL.js","assets/Login-B03_f5Jr.js","assets/Logs-6hhCAMNq.js","assets/ManualFields-BBmReMhO.js","assets/ModeReadOnlyHint-BbDaI646.js","assets/NodePath-BAmJ5Puk.js","assets/Nodes-CM_U6MZ3.css","assets/Nodes-CUQDRaG2.js","assets/NumberField-Ck-yzml_.js","assets/Overview-CGLNmITA.js","assets/Policies-T5SDNvx5.js","assets/Rules-BexfJUab.js","assets/ScoreTable-1CdHSNN4.js","assets/SearchDialog-BYy9haO2.js","assets/SearchList-BHnQqVAr.js","assets/SearchSelect-dTfacmT7.js","assets/Segmented-D77fV1uf.js","assets/Select-CQeFnXbd.js","assets/Settings-BVpmQMTB.css","assets/Settings-Bjn1kaRY.js","assets/Sparkline-DDSKcQuv.js","assets/SubscriptionFields-BFt6RaDN.js","assets/Table-CWQTpxST.js","assets/Tabs-J6X_qWFY.js","assets/Tag-VYg0v42k.js","assets/Trace-DVY88x4V.js","assets/TwemojiCountryFlags-Bymva2JV.woff2","assets/Virtualizer-CoX9Vvwt.js","assets/WallpaperSettings-D2dV5t0I.js","assets/XhttpOptions-_uWNmHxd.js","assets/_commonjsHelpers-CXUWDbkB.js","assets/activity-Bv_AOI7N.css","assets/activity-Cmhm2ZU1.js","assets/antd-BTVob2XE.css","assets/arco-DnDQV30N.css","assets/array-C0VuvQyb.js","assets/auth-B6qSZeuE.js","assets/auth-Bsjrr1D9.js","assets/catppuccin-CFfx8ddQ.css","assets/daeTokens-BVtuNnWZ.js","assets/deviceAliases-1HyVWbxU.js","assets/diff-C25UP37Y.js","assets/duck-night-CbKHyiul.webp","assets/embedv2-6o8T1STg.js","assets/files-Dt8K7QfP.js","assets/flows-Bxm4oAoH.js","assets/fonts-C5_wsAqZ.css","assets/geodata-CvcFemyc.js","assets/geodataUpdate-D6DW7JTP.js","assets/glass-BcMm4w7K.js","assets/glass-piYllnzE.css","assets/gorges-dark-FlgXSNn1.webp","assets/gorges-light-DCWkLX37.webp","assets/groupFilters-AIsAiBGJ.js","assets/halloween-Dfny7j3b.js","assets/halloween-e3DfiasY.css","assets/impact-B8feJDtJ.css","assets/index-DUM-iwa2.js","assets/index-Do3LAoHW.css","assets/index-DydsorFU.js","assets/index-lOGBe7ca.js","assets/kary-pGa0AxYi.css","assets/labels-BJTrcVHY.js","assets/lake-dark-B_VaUlAe.webp","assets/lake-light-oWll36-V.webp","assets/landing-DDUo7mIj.js","assets/lens-BMneTJKP.js","assets/limitHint-BDIG_OIH.js","assets/logo-CKC46m8V.svg","assets/logo-obi05X1B.svg","assets/match.worker-B2aIccpg.js","assets/nav-CNJE79-F.js","assets/nav-zTvSzChG.js","assets/nord-BE7QITf9.css","assets/outbounds-BRvEZFZk.js","assets/paletteSheet-Vc0PGoNW.js","assets/paletteSheets-Bf5fGVE_.js","assets/probe-CRp7vnKO.js","assets/qiangguo-CTOUSOCk.css","assets/recorder-BHyqDNp5.js","assets/rule-ByRx1SS4.js","assets/semi-DGpddBEP.css","assets/square-dark-CG0rwsS1.webp","assets/square-light-OU6dsCf9.webp","assets/subscriptionEntries-DGjoGFjm.js","assets/taishan-dark-BI3cd4fj.webp","assets/taishan-light-Dip0HmJZ.webp","assets/useBackendForm-CBCwTUYJ.js","assets/useCopyRecord-CTmd-FoG.js","assets/useGridSelectionCheckbox-QJOrkRA0.js","assets/useQuickRule-utWlWgCM.js","assets/vendor-editor-50h2cCk6.js","assets/vendor-react-64fcanlc.js","assets/wall-dark-DCO0xUUO.webp","assets/wall-light-BYfte2Bi.webp","assets/wallpaper-CEC7gitM.js","index.html"];
// Each language's catalogue and stylesheets in this build, cached only for a language a reader uses. A partial
// language's list holds the reference language's files too, since it loads them.
const LANGUAGES = {"zh-TW":["assets/fonts-tc-D9rvq3k7.css","assets/locale-zh-TW-activity-CbQbXKcl.js","assets/locale-zh-TW-core-DuxZ12YR.js","assets/locale-zh-TW-rest-tmwKp2wG.js"],"zh-CN":["assets/fonts-sc-Dyn9aW84.css","assets/locale-zh-CN-activity-CZ4_1EQ3.js","assets/locale-zh-CN-core-DNCp_HcL.js","assets/locale-zh-CN-rest-Bo6V-NII.js"],"en":["assets/locale-en-activity-VCoxLMqs.js","assets/locale-en-core-DVWvToEK.js","assets/locale-en-rest-rvLUUNyt.js"]};
// The mock backend's chunk, cached only for a page that runs on it.
const MOCK = ["assets/index-D1WgyvZl.js"];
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
