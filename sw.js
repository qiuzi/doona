const PREFIX = `doona-shell:${self.registration.scope}:`;
// The page reads the same build from index.html, to tell whether this worker taking it over is a new build.
const BUILD = 'b3e64fda107d4808';
const CACHE = PREFIX + BUILD;
const PRECACHE = ["assets/AddCircle-vo-K0uo4.js","assets/AddressMenu-bWSXk5SJ.js","assets/AppearanceControls-qN4KpJJw.js","assets/AreaChart-Cr4WdU0K.js","assets/AreaCurve-DzGCv05e.js","assets/BackendConnect-dpll2VmO.js","assets/CardView-DxlNb7Ss.js","assets/ChainFields-DXMGxigW.js","assets/Checkbox-ercJaeNp.js","assets/CheckboxSet-DJSFH5El.js","assets/CodeEditor-BJrVC7Tm.js","assets/ConditionRow-ChBF56M-.js","assets/Config-Cg14EFCK.js","assets/Connections-CpJikzkb.js","assets/CopyLine-BgXuJJyo.js","assets/Coverage-DIAhcCum.js","assets/DaeCode-CeEV2GWy.js","assets/Delete-B9T5CxjS.js","assets/DeviceScopeDialog-B0Dxi8l0.js","assets/Diff-b0cSVifa.js","assets/Dns-Bj5G5d1c.js","assets/Dns-CsAXSf3H.css","assets/Donut-DKB_8R0i.js","assets/Edit-doPRYzlg.js","assets/Editors-B4ciM2fN.css","assets/Editors-pYS-8alm.js","assets/Events-DWuA2h4c.js","assets/FlagPicker-CNOwu4fe.js","assets/Flows-C32dbzpm.js","assets/Flows-CFNotQUH.css","assets/GridList-Dxd1MNMs.js","assets/ItemText-CVJxUcSR.js","assets/Login-DGQ_kvud.js","assets/Logs-4-JMoL_z.js","assets/ManualFields-Bvbuj9fN.js","assets/MissingData-Bp6LGTwU.js","assets/ModeReadOnlyHint-Csr2OErk.js","assets/NodePath-Bxlaqrkn.js","assets/Nodes-CY0Edndc.js","assets/Nodes-Dz09mbUJ.css","assets/NumberField-Bd_mt_cB.js","assets/Overview-TNKhkorC.js","assets/PageMissing-CJjTQBre.js","assets/Policies-Bbafh4T7.js","assets/Rules-CpPspztp.js","assets/SaveConfigDialog-Ufyx1uLh.js","assets/ScoreTable-D6WpPwXT.js","assets/SearchDialog-DVq257sK.js","assets/SearchList-BDlh4_FN.js","assets/SearchSelect-BntiDCRZ.js","assets/Segmented-DuelPCKa.js","assets/Select-DmRG2KSd.js","assets/ServiceRulesDialog-BNBCBwkV.js","assets/Settings-CUoEreoG.css","assets/Settings-Cb4eWjZl.js","assets/Snippet-BBM1H9F1.js","assets/Sparkline-CD9oMbvJ.js","assets/SubscriptionFields-CbMwyElr.js","assets/Table-BhEHG2RT.js","assets/Tabs-BYuciX6o.js","assets/Tag-CfJGE1kR.js","assets/Trace-DkLHEo7R.js","assets/TwemojiCountryFlags-Bymva2JV.woff2","assets/Virtualizer-X8zWCTd5.js","assets/WallpaperSettings-DMRbyxBE.js","assets/XhttpOptions-CQWJ76Sg.js","assets/_commonjsHelpers-CXUWDbkB.js","assets/activity-D4U10wKR.js","assets/activity-MFHjuZt0.css","assets/antd-BTVob2XE.css","assets/arco-DnDQV30N.css","assets/array-C0VuvQyb.js","assets/auth-LtUxiP6h.js","assets/catppuccin-CFfx8ddQ.css","assets/deviceAliases-DkZZPyhl.js","assets/diff-C25UP37Y.js","assets/duck-night-CbKHyiul.webp","assets/files-DYu_hH9N.js","assets/flows-CnCVgeKC.js","assets/fonts-C5_wsAqZ.css","assets/geodata-CvcFemyc.js","assets/geodataUpdate-DXiHXhlT.js","assets/glass-BY1czRJg.js","assets/glass-C2pszBnt.css","assets/gorges-dark-FlgXSNn1.webp","assets/gorges-light-DCWkLX37.webp","assets/groupFilters-BZ-opwKe.js","assets/impact-B8feJDtJ.css","assets/index-DUM-iwa2.js","assets/index-DdBKifQJ.js","assets/index-RbmgpY3O.css","assets/index-tGCs7lel.js","assets/kary-pGa0AxYi.css","assets/labels-BJTrcVHY.js","assets/lake-dark-B_VaUlAe.webp","assets/lake-light-oWll36-V.webp","assets/landing-DU9uQLp8.js","assets/limitHint-CKu3GKvP.js","assets/logo-obi05X1B.svg","assets/match.worker-B2aIccpg.js","assets/minguo-lTfF5f8Q.css","assets/nav-VMeimvCD.js","assets/nav-fy77nwrI.js","assets/nodes-D4HzomoP.js","assets/nord-BE7QITf9.css","assets/outbounds-CTOzrjDC.js","assets/paletteSheet-Vc0PGoNW.js","assets/paletteSheets-CWg888Zq.js","assets/pastedUrl-DVyN4JyT.js","assets/policyText-bXymTIEs.js","assets/probe-8UDPj1G8.js","assets/qiangguo-DzPztAUY.css","assets/recorder-BHyqDNp5.js","assets/rule-ixPyjgLS.js","assets/ruleText-BHbCRpdw.js","assets/semi-DGpddBEP.css","assets/square-dark-CG0rwsS1.webp","assets/square-light-OU6dsCf9.webp","assets/subscriptionEntries-BVWN3iFb.js","assets/subscriptions-DdKutTRW.js","assets/taishan-dark-BI3cd4fj.webp","assets/taishan-light-Dip0HmJZ.webp","assets/useBackendForm-CvUKTHnm.js","assets/useCopyRecord-BRS2XUr0.js","assets/useDismissed-DPa6wVL5.js","assets/useGridSelectionCheckbox-O4T4S-Xk.js","assets/useQuickRule-Bid29XJu.js","assets/vendor-editor-50h2cCk6.js","assets/vendor-react-64fcanlc.js","assets/wall-dark-DCO0xUUO.webp","assets/wall-light-BYfte2Bi.webp","assets/wallpaper-CEC7gitM.js","index.html"];
// Each language's catalogue and stylesheets in this build, cached only for a language a reader uses. A partial
// language's list holds the reference language's files too, since it loads them.
const LANGUAGES = {"zh-TW":["assets/fonts-tc-D9rvq3k7.css","assets/locale-zh-TW-activity-CMXgIVn-.js","assets/locale-zh-TW-core-B-dwpXXe.js","assets/locale-zh-TW-rest-DHkzaPu2.js"],"zh-CN":["assets/fonts-sc-Dyn9aW84.css","assets/locale-zh-CN-activity-Fb3Jvjv7.js","assets/locale-zh-CN-core-C-9L2JFF.js","assets/locale-zh-CN-rest-DVXZo2N3.js"],"en":["assets/locale-en-activity-CHrKn-8p.js","assets/locale-en-core--zsiJGMu.js","assets/locale-en-rest-vrpgEzP4.js"]};
// The mock backend's chunk, cached only for a page that runs on it.
const MOCK = ["assets/index-BRNXwW6J.js"];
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
