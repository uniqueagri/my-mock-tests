/* ExamForge mock loader
   Put this file at: data/mock-loader.js */

/* Late-event fix: index.html starts its main code only AFTER the mock loads,
   by which time DOMContentLoaded / load have already fired. */
(function () {
  var docAdd = document.addEventListener.bind(document);
  document.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded' && document.readyState !== 'loading' && typeof fn === 'function') {
      setTimeout(function () { try { fn.call(document, new Event('DOMContentLoaded')); } catch (e) { console.error(e); } }, 0);
      return;
    }
    return docAdd(type, fn, opts);
  };
  var winAdd = window.addEventListener.bind(window);
  window.addEventListener = function (type, fn, opts) {
    if (type === 'load' && document.readyState === 'complete' && typeof fn === 'function') {
      setTimeout(function () { try { fn.call(window, new Event('load')); } catch (e) { console.error(e); } }, 0);
      return;
    }
    return winAdd(type, fn, opts);
  };
})();

(function () {
  function showError(text) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;color:#222;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:16px/1.5 system-ui,sans-serif';
    d.innerHTML = '<div><div style="font-size:44px">⚠️</div><h3>Mock test could not be loaded</h3><p>' +
      String(text).replace(/</g, '&lt;') + '</p></div>';
    document.body.appendChild(d);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src + (src.indexOf('?') > -1 ? '&' : '?') + 'v=' + Date.now();
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
  }

  window.loadSelectedMock = function () {
    var id = new URLSearchParams(location.search).get('id');
    return fetch('data/mocks.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('data/mocks.json not found');
        return r.json();
      })
      .catch(function () {
        return { defaultMockId: 'plant-breeding', mocks: [{ id: 'plant-breeding', title: 'Plant Breeding', file: 'quiz-data.js', active: true }] };
      })
      .then(function (reg) {
        var mocks = reg.mocks || [];
        var m = null;
        if (id) {
          m = mocks.find(function (x) { return x.id === id; });
          if (!m) throw new Error('No mock found with id "' + id + '".');
        } else {
          m = mocks.find(function (x) { return x.id === reg.defaultMockId && x.active; }) ||
              mocks.find(function (x) { return x.active; });
          if (!m) throw new Error('No active mock is available.');
        }
        if (m.active === false) throw new Error('This mock is currently disabled.');
        if (!/^[a-zA-Z0-9_-]+\.js$/.test(m.file || '')) throw new Error('Invalid mock file name.');
        return loadScript('data/' + m.file).then(function () {
          if (typeof quizData === 'undefined' || !quizData.questions) {
            throw new Error('Question file "' + m.file + '" is not in the correct format.');
          }
          if (!quizData.settings) quizData.settings = {};
          if (!quizData.settings.topic) quizData.settings.topic = m.title;
        });
      })
      .catch(function (e) {
        showError(e.message);
        throw e;
      });
  };
})();
