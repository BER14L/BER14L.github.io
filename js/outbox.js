/* A working model of the JelPOS offline-first write path:
   till -> local outbox -> cloud -> kitchen display. In-memory only, fictional items. */
(function () {
  'use strict';
  var root = document.querySelector('.demo');
  if (!root) return;
  var t = function (k) { return (window.I18N && window.I18N.t(k)) || k; };
  var $ = function (id) { return document.getElementById(id); };
  var net = $('netToggle'), netLabel = $('netLabel'), queueEl = $('queue'), countEl = $('outCount'),
      syncedEl = $('synced'), ticketsEl = $('tickets'), hint = $('demoHint');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var online = true, outbox = [], synced = 0, tickets = [], seq = 1, draining = false;

  function stamp() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2); }

  function packet(pipe, done) {
    if (reduce || !pipe || pipe.offsetParent === null) { done && done(); return; }
    var p = document.createElement('span');
    p.className = 'pkt';
    pipe.appendChild(p);
    var w = pipe.clientWidth - 7;
    var a = p.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + w + 'px)' }], { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)' });
    a.onfinish = function () { p.remove(); done && done(); };
  }

  function render() {
    countEl.textContent = outbox.length;
    queueEl.innerHTML = '';
    outbox.slice(-6).forEach(function (s) {
      var li = document.createElement('li');
      li.innerHTML = '<span>#' + s.id + ' ' + t('demo.' + s.key) + '</span><span>' + s.time + '</span>';
      queueEl.appendChild(li);
    });
    if (outbox.length > 6) {
      var more = document.createElement('li');
      more.textContent = '+' + (outbox.length - 6);
      queueEl.appendChild(more);
    }
    syncedEl.textContent = synced;
    ticketsEl.innerHTML = '';
    tickets.slice(-5).reverse().forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = t('demo.ticket') + ' ' + s.id + ' · ' + t('demo.' + s.key);
      ticketsEl.appendChild(li);
    });
    netLabel.textContent = online ? t('demo.online') : t('demo.offline');
    net.setAttribute('aria-pressed', String(online));
    root.classList.toggle('is-offline', !online);
  }

  /* {s} is the English plural ending; Georgian keeps the noun singular after a number */
  function say(k, n) { hint.textContent = t(k).replace('{n}', n == null ? '' : n).replace('{s}', n === 1 ? '' : 's'); }

  function drain() {
    if (!online || draining || !outbox.length) return;
    draining = true;
    (function next() {
      if (!online || !outbox.length) { draining = false; render(); if (online && !outbox.length) say('demo.hDrained', synced); return; }
      var s = outbox[0];
      packet($('pipeB'), function () {
        outbox.shift(); synced++; render();
        packet($('pipeC'), function () { tickets.push(s); render(); });
        setTimeout(next, reduce ? 0 : 160);
      });
    })();
  }

  function ring(btn) {
    var s = { id: seq++, key: btn.getAttribute('data-key'), time: stamp() };
    packet($('pipeA'), function () {
      outbox.push(s);
      render();
      if (online) { say('demo.hOnline'); drain(); }
      else say('demo.hQueued', outbox.length);
    });
  }

  root.querySelectorAll('.demo__menu button').forEach(function (b) {
    b.addEventListener('click', function () { ring(b); });
  });
  net.addEventListener('click', function () {
    online = !online;
    render();
    if (online) { say(outbox.length ? 'demo.hBack' : 'demo.hBack0', outbox.length); drain(); }
    else say('demo.hCut');
  });

  window.addEventListener('langchange', function () { render(); say('demo.hint'); });
  render();
  say('demo.hint');
})();
