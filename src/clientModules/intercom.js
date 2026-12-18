/**
 * Loads the Intercom messenger for anonymous visitors and reports each
 * client-side page change to Intercom.
 *
 * Only runs on the production host so local dev servers, `npm run serve`,
 * and forks do not create visitors in Intercom. The `window` check also keeps
 * the module safe during Docusaurus's build-time pre-rendering.
 *
 * If Intercom moves to Google Tag Manager, delete this file and its
 * `clientModules` entry in docusaurus.config.js to avoid loading it twice.
 */

const INTERCOM_HOST = 'docs.ed-fi.org';
const APP_ID = 'kslh7pfe';

function isEnabled() {
  return (
    typeof window !== 'undefined' && window.location.hostname === INTERCOM_HOST
  );
}

function loadIntercom() {
  window.intercomSettings = {
    api_base: 'https://api-iam.intercom.io',
    app_id: APP_ID,
  };

  // Intercom's standard loader, reformatted. It queues calls until the widget
  // script arrives, and re-attaches if Intercom is already on the page.
  const w = window;
  const ic = w.Intercom;
  if (typeof ic === 'function') {
    ic('reattach_activator');
    ic('update', w.intercomSettings);
    return;
  }

  const d = document;
  const i = function () {
    i.c(arguments);
  };
  i.q = [];
  i.c = function (args) {
    i.q.push(args);
  };
  w.Intercom = i;

  const l = function () {
    const s = d.createElement('script');
    s.type = 'text/javascript';
    s.async = true;
    s.src = `https://widget.intercom.io/widget/${APP_ID}`;
    const x = d.getElementsByTagName('script')[0];
    x.parentNode.insertBefore(s, x);
  };
  if (d.readyState === 'complete') {
    l();
  } else if (w.attachEvent) {
    w.attachEvent('onload', l);
  } else {
    w.addEventListener('load', l, false);
  }
}

if (isEnabled()) {
  loadIntercom();
}

export function onRouteDidUpdate({ location, previousLocation }) {
  if (
    isEnabled() &&
    previousLocation &&
    location.pathname !== previousLocation.pathname &&
    typeof window.Intercom === 'function'
  ) {
    window.Intercom('update');
  }
}
