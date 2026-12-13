// Pages génériques des liens partagés. Le code du lien sert seulement au
// bouton « Ouvrir dans DefyMe » : la page n'appelle aucun serveur et ne
// montre aucun contenu. Un code mal formé est ignoré.
(function () {
  var kind = document.body.dataset.kind; // "m" ou "p"
  var en = !/^fr\b/i.test(navigator.language || 'fr');
  var texts = {
    fr: {
      m: ['Ce contenu t’attend sur DefyMe', 'Ouvre-le dans l’app pour le voir et voter.'],
      p: ['Ce profil t’attend sur DefyMe', 'Ouvre-le dans l’app pour découvrir ses duels.'],
      open: 'Ouvrir dans DefyMe',
      stores: 'DefyMe arrive bientôt sur l’App Store et Google Play.',
      home: 'Découvrir DefyMe', help: 'Aide'
    },
    en: {
      m: ['This content is waiting for you on DefyMe', 'Open it in the app to watch it and vote.'],
      p: ['This profile is waiting for you on DefyMe', 'Open it in the app to discover their duels.'],
      open: 'Open in DefyMe',
      stores: 'DefyMe is coming soon to the App Store and Google Play.',
      home: 'Discover DefyMe', help: 'Help'
    }
  };
  var t = texts[en ? 'en' : 'fr'];
  if (en) {
    document.documentElement.lang = 'en';
    document.title = t[kind][0];
    document.getElementById('title').textContent = t[kind][0];
    document.getElementById('lead').textContent = t[kind][1];
    document.getElementById('open').textContent = t.open;
    document.getElementById('stores').textContent = t.stores;
    document.getElementById('home').textContent = t.home;
    document.getElementById('help').textContent = t.help;
  }
  var code = (new URLSearchParams(location.search).get('c') || '').toUpperCase();
  var pattern = kind === 'm' ? /^DM-[0-9A-HJKMNP-TV-Z]{6}$/ : /^DP-[0-9A-HJKMNP-TV-Z]{6}$/;
  var open = document.getElementById('open');
  if (pattern.test(code)) {
    open.href = 'com.defyme.app://' + kind + '?c=' + encodeURIComponent(code);
    open.hidden = false;
  }
})();
