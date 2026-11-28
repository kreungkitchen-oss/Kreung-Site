var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
var root = document.querySelector('.kx [data-est]');
if (!root) return;
var form = root.querySelector('form');
var $ = function (s) { return root.querySelector(s); };
var val = function (name) { var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]'); return el ? el.value : ''; };
var topPath = 'kreungla.com';
try { topPath = window.top.location.pathname || topPath; } catch (e) {}
try {
  var params = new URLSearchParams(window.top.location.search);
  var t = params.get('type'); if (t) form.querySelectorAll('[name="event-type"]').forEach(function (r) { r.checked = r.value === t; });
  var pk = params.get('package'); if (pk) form.querySelectorAll('[name="package"]').forEach(function (r) { r.checked = r.value === pk; });
  var sv = params.get('service'); if (sv) form.querySelectorAll('[name="service"]').forEach(function (r) { r.checked = r.value === sv; });
} catch (e) {}

var last = { food: 0, delivery: 0, fee: 0, total: 0, pp: 0, guests: 0, warns: [] };
$('[data-live]').removeAttribute('hidden');
$('[data-static]').hidden = true;
function update() {
  var guests = Math.max(0, parseInt(val('guests'), 10) || 0);
  var price = CFG.prices[val('package')] || 0;
  var service = val('service');
  var food = guests * price;
  var delivery = service === 'Drop-off' ? CFG.delivery : 0;
  var fee = 0;
  if (service === 'Drop-off' && guests >= CFG.feeDropMin) fee = food * CFG.feeDropPct / 100;
  if (service === 'On-site grill') fee = Math.max(food * CFG.feeOnsitePct / 100, CFG.feeOnsiteMin);
  var d = val('event-date');
  var dow = d ? new Date(d + 'T12:00:00').getDay() : -1;
  var weekend = dow === 0 || dow === 6;
  var onsite = service === 'On-site grill';
  var min = onsite ? CFG.minOnsite : weekend ? CFG.minWeekend : CFG.minDrop;
  var svcName = onsite ? 'on-site grilling' : service === 'Pickup' ? 'pickup' : 'drop-off';
  var dayName = onsite ? '' : !d ? 'weekday ' : weekend ? 'weekend ' : 'weekday ';
  $('[data-total]').textContent = money(food);
  $('[data-pp]').textContent = guests ? 'Food total: ' + guests + ' guests × $' + price : 'Enter your guest count';
  $('[data-min]').textContent = food >= min ? '✓ Meets the ' + money(min) + ' ' + dayName + svcName + ' minimum' + (!onsite && !d ? ' (' + money(CFG.minWeekend) + ' on weekends)' : '') + '.' : '';
  var warns = [];
  if (food < min) {
    var need = price ? Math.ceil(min / price) : 0;
    var w = money(min) + ' minimum for ' + dayName + svcName + ". That's about " + need + ' guests on this package, or choose a bigger package.';
    if (!onsite && weekend) w += ' Our weekday minimum is just ' + money(CFG.minDrop) + '.';
    if (!onsite && !d) w += ' (' + money(CFG.minWeekend) + ' on weekends.)';
    warns.push(w);
  }
  if (d) {
    var days = (new Date(d + 'T12:00:00').getTime() - Date.now()) / 86400000;
    if (days < CFG.lead) warns.push("That's less than " + CFG.lead + " days away. We need 2 weeks' notice, but send it anyway and we'll check.");
  }
  $('[data-warn]').innerHTML = warns.map(function (x) { return '<li>' + x + '</li>'; }).join('');
  var notes = [];
  if (onsite) notes.push('<b>Production fee applies.</b> On-site grilling includes a ' + CFG.feeOnsitePct + '% production fee (starting at $' + CFG.feeOnsiteMin + ') for our grill team, equipment and setup.');
  else if (service === 'Drop-off' && guests >= CFG.feeDropMin) notes.push('<b>Production fee applies.</b> Drop-off orders for ' + CFG.feeDropMin + '+ guests include a ' + CFG.feeDropPct + '% production fee for the extra staffing and logistics.');
  $('[data-notes]').innerHTML = notes.map(function (n) { return '<li>' + n + ' It’s a one-time charge, not a gratuity, and it’s itemized on your quote.</li>'; }).join('');
  last = { food: food, delivery: delivery, fee: fee, total: food, pp: price, guests: guests, warns: warns };
}
form.addEventListener('input', update);
form.addEventListener('change', update);
update();

var steps = [].slice.call(form.querySelectorAll('[data-step]'));
var dots = [].slice.call(root.querySelectorAll('[data-steps] li'));
var back = $('[data-back]'), next = $('[data-next]'), submit = $('[data-submit]'), announce = $('[data-step-announce]');
$('[data-steps]').hidden = false;
var cur = 0;
function show(i, focus) {
  cur = i;
  steps.forEach(function (s, j) { s.hidden = j !== i; });
  dots.forEach(function (d, j) { d.classList.toggle('on', j <= i); });
  back.hidden = i === 0; next.hidden = i === steps.length - 1; submit.hidden = i !== steps.length - 1;
  var lg = steps[i].querySelector('legend');
  announce.textContent = 'Step ' + (i + 1) + ' of ' + steps.length + ': ' + (lg ? lg.textContent.replace(/^\d\.\s*/, '') : '');
  if (focus !== false) { var f = steps[i].querySelector('input:not([type=hidden]), select, textarea'); if (f) f.focus(); }
}
function validate(fs) {
  var firstBad = null;
  fs.querySelectorAll('input[required]').forEach(function (el) {
    var ids = (el.getAttribute('aria-describedby') || '').split(' ');
    var errId = ids.filter(function (id) { return /-err$/.test(id); })[0];
    var err = errId ? root.querySelector('#' + errId) : null;
    var msg = '';
    if (el.type === 'checkbox') { if (!el.checked) msg = 'Please check this box to send your request.'; }
    else if (!el.value.trim()) msg = 'Please fill this in.';
    else if (el.type === 'email' && !el.checkValidity()) msg = 'Please enter a valid email address.';
    else if (el.type === 'number' && (parseInt(el.value, 10) || 0) < 1) msg = 'Please enter how many guests.';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
    if (msg && !firstBad) firstBad = el;
  });
  if (firstBad) firstBad.focus();
  return !firstBad;
}
next.addEventListener('click', function () { if (validate(steps[cur])) show(cur + 1); });
back.addEventListener('click', function () { show(cur - 1); });

function googlePairs() {
  var f = new FormData(form);
  var g = function (k) { return String(f.get(k) || '').trim(); };
  var pkgId = g('package'), diet = g('dietary');
  var details = [
    'Package: ' + (CFG.names[pkgId] || pkgId) + ' ($' + (CFG.prices[pkgId] || 0) + '/person)',
    'Drinks: ' + (g('drinks') || 'No'),
    'Exact guest count: ' + last.guests,
    'Website estimate (food only): ' + money(last.food) + ' (' + last.guests + ' × $' + last.pp + '). Delivery ' + (g('service') === 'Drop-off' ? 'from ' + money(last.delivery) : '$0') + ', production fee ' + (last.fee ? 'about ' + money(last.fee) : 'none') + ', plus tax (added in your quote).',
    g('budget') && 'Budget (their words): ' + g('budget'),
    diet && 'Dietary needs (their words): ' + diet,
    g('heard-about') && 'Heard about us: ' + g('heard-about'),
    last.warns.length ? 'Notes from the estimator: ' + last.warns.join(' ') : '',
    'Sent from: kreungla.com ' + topPath,
  ].filter(Boolean).join('\n');
  var ymd = g('event-date').split('-');
  var F = GF.GFORM;
  var pairs = [
    ['emailAddress', g('email')], [F.name, g('name')], [F.phone, g('phone') || 'Not given'], [F.company, g('company')],
    [F.eventType, GF.EVENT_TYPE[g('event-type')] || 'Other'],
    [F.date + '_year', ymd[0] || ''], [F.date + '_month', ymd[1] ? String(+ymd[1]) : ''], [F.date + '_day', ymd[2] ? String(+ymd[2]) : ''],
    [F.time, time12(g('event-time')) || 'Not given'], [F.loc, g('location')], [F.guests, guestRange(last.guests)], [F.budget, budgetFor(last.total)],
    [F.service, GF.SERVICE_TEXT[g('service')] || g('service')], [F.serve, time12(g('event-time'))], [F.details, details], [F.notes, g('notes')],
    [F.source, GF.SOURCE[g('heard-about')] || 'Other'], [F.ack, GF.ACK_TEXT],
  ];
  dietChoices(diet).forEach(function (v) { pairs.push([F.diet, v]); });
  return pairs;
}
var sending = false;
form.addEventListener('submit', function (e) {
  e.preventDefault();
  update();
  for (var i = 0; i < steps.length; i++) { steps[i].hidden = false; if (!validate(steps[i])) { show(i); validate(steps[i]); return; } }
  if (sending) return;
  sending = true; submit.disabled = true; submit.textContent = 'Sending…';
  var isBot = !!String(new FormData(form).get('website') || '').trim();
  var done = function () {
    form.innerHTML = '<div class="thanks" role="status"><h3>Thanks! We got it.</h3><p>We’ll reply within 24 hours, usually the same day, with a real quote. Need us sooner? Text (562) 726-5072.</p></div>';
    form.classList.remove('q-main');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  if (isBot) { done(); return; }
  var body = new URLSearchParams(); googlePairs().forEach(function (p) { body.append(p[0], p[1]); });
  Promise.race([fetch(GF.GFORM_URL, { method: 'POST', mode: 'no-cors', body: body }).catch(function () {}), new Promise(function (r) { setTimeout(r, 8000); })]).then(done);
});
show(0, false);
