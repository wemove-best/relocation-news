(function (global) {
  "use strict";

  var DEFAULT_FEEDS = {
    en: "https://cdn.jsdelivr.net/gh/wemove-best/relocation-news@main/feed.json",
    ru: "https://cdn.jsdelivr.net/gh/wemove-best/relocation-news@main/feed-ru.json"
  };

  var CSS = [
    ".wmt-root{position:relative;display:flex;align-items:stretch;width:100%;background:#0B0B0B;color:#fff;border-radius:12px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;min-height:48px;line-height:1.4;box-sizing:border-box}",
    ".wmt-badge{flex:0 0 auto;display:flex;align-items:center;gap:7px;background:#FF5043;color:#fff;font-weight:800;font-size:12.5px;letter-spacing:.03em;text-transform:uppercase;padding:0 14px;text-decoration:none;z-index:2;white-space:nowrap}",
    ".wmt-badge:hover{background:#D63A2F}",
    ".wmt-badge .dot{width:7px;height:7px;border-radius:50%;background:#fff;display:inline-block}",
    ".wmt-viewport{position:relative;flex:1;overflow:hidden;display:flex;align-items:center}",
    ".wmt-track{display:flex;align-items:center;white-space:nowrap;width:max-content;will-change:transform;animation:wmt-scroll linear infinite}",
    ".wmt-root:hover .wmt-track{animation-play-state:paused}",
    "@keyframes wmt-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}",
    ".wmt-item{display:inline-flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-size:13.5px;padding:0 18px}",
    ".wmt-item:hover .wmt-title{text-decoration:underline}",
    ".wmt-item .dt{color:#FF8A7E;font-size:12px;font-weight:700}",
    ".wmt-item .ct{background:rgba(255,255,255,.14);border-radius:6px;padding:2px 7px;font-size:11.5px;color:#eee}",
    ".wmt-sep{color:#FF5043;margin-left:14px;font-weight:700}",
    ".wmt-loading{padding:0 16px;font-size:13px;color:#bbb}"
  ].join("\n");

  function ensureStyle(doc) {
    if (!doc.getElementById("wmt-styles")) {
      var s = doc.createElement("style");
      s.id = "wmt-styles";
      s.textContent = CSS;
      (doc.head || doc.body).appendChild(s);
    }
  }

  function mount(target, options) {
    var opts = options || {};
    var rootEl = typeof target === "string" ? document.querySelector(target) : target;
    if (!rootEl) throw new Error("WeMoveNewsTicker: target element not found");
    var doc = rootEl.ownerDocument || document;
    ensureStyle(doc);
    var lang = opts.lang === "ru" ? "ru" : "en";
    var feedUrl = opts.feedUrl || DEFAULT_FEEDS[lang];
    var limit = opts.limit || 15;
    var speed = opts.secondsPerItem || 5;

    var wrap = doc.createElement("div");
    wrap.className = "wmt-root";
    var badge = doc.createElement("a");
    badge.className = "wmt-badge";
    badge.href = (lang === "ru" ? "https://wemove.best/journal/" : "https://wemove.best/en/journal/") + "?utm_source=news_ticker&utm_medium=credit&utm_campaign=github_news";
    badge.target = "_blank";
    badge.rel = "noopener";
    var dot = doc.createElement("span"); dot.className = "dot";
    badge.appendChild(dot);
    badge.appendChild(doc.createTextNode(opts.label || (lang === "ru" ? "WeMove Новости" : "WeMove News")));

    var vp = doc.createElement("div"); vp.className = "wmt-viewport";
    var track = doc.createElement("div"); track.className = "wmt-track";
    var loading = doc.createElement("span"); loading.className = "wmt-loading";
    loading.textContent = lang === "ru" ? "Загрузка новостей…" : "Loading news…";
    track.appendChild(loading);
    vp.appendChild(track);
    wrap.appendChild(badge); wrap.appendChild(vp);
    rootEl.innerHTML = "";
    rootEl.appendChild(wrap);

    var controller = (typeof AbortController !== "undefined") ? new AbortController() : null;

    function renderItems(items) {
      track.innerHTML = "";
      var slice = items.slice(0, limit);
      // two copies for seamless -50% loop
      [0, 1].forEach(function () {
        slice.forEach(function (it) {
          var a = doc.createElement("a");
          a.className = "wmt-item";
          a.target = "_blank";
          a.rel = "noopener";
          var u = it.url || "https://wemove.best/en/journal/";
          a.href = u + (u.indexOf("?") === -1 ? "?" : "&") + "utm_source=news_ticker&utm_medium=embed&utm_campaign=github_news";
          var dt = doc.createElement("span"); dt.className = "dt"; dt.textContent = it.date || "";
          var title = doc.createElement("span"); title.className = "wmt-title"; title.textContent = it.title || "";
          a.appendChild(dt); a.appendChild(title);
          if (it.country) {
            var ct = doc.createElement("span"); ct.className = "ct"; ct.textContent = it.country;
            a.appendChild(ct);
          }
          var sep = doc.createElement("span"); sep.className = "sep"; sep.textContent = "•";
          a.appendChild(sep);
          track.appendChild(a);
        });
      });
      var dur = Math.max(30, slice.length * speed);
      track.style.animationDuration = dur + "s";
    }

    fetch(feedUrl + (feedUrl.indexOf("?") === -1 ? "?" : "&") + "v=" + Math.floor(Date.now() / 600000), controller ? { signal: controller.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) { renderItems(data.items || []); })
      .catch(function () {
        track.innerHTML = "";
        var a = doc.createElement("a");
        a.className = "wmt-item";
        a.href = lang === "ru" ? "https://wemove.best/journal/" : "https://wemove.best/en/journal/";
        a.textContent = lang === "ru" ? "Читать журнал переездов и виз на wemove.best →" : "Read the moving & visa journal on wemove.best →";
        track.appendChild(a);
      });

    return {
      destroy: function () { if (controller) controller.abort(); rootEl.innerHTML = ""; }
    };
  }

  global.WeMoveNewsTicker = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis);
