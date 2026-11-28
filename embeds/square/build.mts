// Builds a self-contained Square Online embed (packages + estimator) from the new site's data.
import { packages, packagesNote, policies, minimumsText, packagePricesText } from '/home/claude/kreung-site/src/data/business.ts';
import * as GF from '/home/claude/kreung-site/src/data/googleForm.ts';
import { writeFileSync } from 'node:fs';

const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const eventTypes = ['Corporate or office lunch', 'Private celebration', 'Wedding or engagement', 'Community event', 'Other'];
const heard = ['Google', 'ChatGPT or other AI', 'Instagram', 'Yelp', 'Catering marketplace', 'Referral', 'Saw us at a market', 'Other'];
const cfg = {
  prices: Object.fromEntries(packages.map((p) => [p.id, p.price])),
  names: Object.fromEntries(packages.map((p) => [p.id, p.name])),
  delivery: policies.deliveryFrom, feeDropPct: policies.productionFeeDropoffPct, feeDropMin: policies.productionFeeDropoffThreshold,
  feeOnsitePct: policies.productionFeeOnsitePct, feeOnsiteMin: policies.productionFeeOnsiteMin,
  minDrop: policies.minimumDropoff, minWeekend: policies.minimumWeekend, minOnsite: policies.minimumOnsite, lead: policies.leadTimeDays,
};
const gf = {
  GFORM: GF.GFORM, GFORM_URL: GF.GFORM_URL, EVENT_TYPE: GF.EVENT_TYPE, SERVICE_TEXT: GF.SERVICE_TEXT, SOURCE: GF.SOURCE, ACK_TEXT: GF.ACK_TEXT,
};
const proteinsLine = (p: string) => (p === '1 protein' ? 'Choose 1 protein' : p === '2 proteins' ? 'Choose 2 proteins' : p);

const tiers = packages.map((p) => `
    <article class="tier${p.popular ? ' pop' : ''}">
      ${p.popular ? '<span class="badge">Most popular</span>' : ''}
      <h3 class="nm">${esc(p.name)}</h3>
      <p class="pp">$${p.price}<small>per person</small></p>
      <ul><li>${esc(proteinsLine(p.proteins))}</li><li>${esc(p.sides)}</li><li>${esc(p.bestFor)}</li></ul>
    </article>`).join('');

const css = `
.kx{--plum:#2b1b3f;--cream:#fdf2db;--yellow:#f7d63b;--orange:#f4a100;--pink:#c75682;--pink-d:#9a3762;--teal:#2f95a1;--white:#fff;--muted:#5b4d6b;--r-big:28px;--r-card:22px;--f:'Archivo','Helvetica Neue',Arial,sans-serif;
  background:var(--plum);color:var(--cream);font-family:var(--f);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased;padding:clamp(48px,8vw,110px) clamp(18px,3vw,24px)}
.kx *,.kx *::before,.kx *::after{box-sizing:border-box}
.kx p{margin:0 0 1em}.kx ul,.kx ol{padding-left:1.2em}.kx button{font:inherit;color:inherit}.kx a{color:inherit;text-underline-offset:3px}
.kx .wrap{max-width:1200px;margin:0 auto}
.kx [hidden]{display:none!important}
.kx .vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.kx h2{font-family:var(--f);font-stretch:75%;font-weight:850;text-transform:uppercase;line-height:.95;letter-spacing:.025em;color:var(--yellow);-webkit-text-stroke:2px var(--plum);paint-order:stroke fill;text-shadow:4px 4px 0 var(--pink);font-size:clamp(36px,5.4vw,72px);margin:0 0 .4em}
.kx .lede{font-size:clamp(18px,1.7vw,21px);max-width:52ch;margin-bottom:clamp(28px,4vw,44px)}
.kx .tiers{display:grid;gap:16px}
.kx .tier{position:relative;display:flex;flex-direction:column;gap:10px;background:var(--cream);color:var(--plum);border:2.5px solid var(--plum);border-radius:var(--r-card);padding:26px 22px 22px}
.kx .tier.pop{background:var(--yellow);box-shadow:8px 8px 0 var(--pink)}
.kx .tier .nm{font-stretch:75%;font-weight:900;text-transform:uppercase;font-size:26px;line-height:1;margin:0}
.kx .tier .pp{font-stretch:75%;font-weight:900;font-size:56px;line-height:.9;margin:0}
.kx .tier .pp small{display:inline-block;margin-left:6px;font-stretch:100%;font-weight:700;font-size:15px}
.kx .tier ul{margin:0;padding-left:1.1em}.kx .tier li{margin-bottom:4px}
.kx .badge{position:absolute;top:-14px;right:16px;background:var(--pink-d);color:var(--cream);border:2px solid var(--plum);border-radius:999px;padding:4px 12px;font-weight:800;font-size:13px;text-transform:uppercase;letter-spacing:.04em}
.kx .pk-note{margin:22px 0 clamp(36px,5vw,56px);font-weight:600}
.kx .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 28px;border-radius:999px;border:2.5px solid var(--plum);background:var(--cream);color:var(--plum);font:700 17px/1.1 var(--f);cursor:pointer;transition:transform .15s,box-shadow .15s}
.kx .btn:hover{transform:translate(-2px,-2px);box-shadow:4px 4px 0 currentColor}
.kx .btn--y{background:var(--yellow)}
.kx .btn:focus-visible{outline:3px solid var(--teal);outline-offset:3px}
.kx .field{display:grid;gap:6px;margin-bottom:16px}
.kx .field label,.kx .field .lbl{font-weight:700}
.kx .hint{font-size:14px;color:var(--muted);font-weight:500}
.kx .field input:not([type=radio]):not([type=checkbox]),.kx .field select,.kx .field textarea{width:100%;min-height:52px;padding:10px 16px;font:500 16px var(--f);color:var(--plum);background:var(--white);border:2px solid var(--plum);border-radius:14px}
.kx .field textarea{min-height:110px;resize:vertical}
.kx .field input:focus-visible,.kx .field select:focus-visible,.kx .field textarea:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.kx .est{display:grid;gap:24px;align-items:start}
.kx .q-main{background:var(--cream);color:var(--plum);border-radius:var(--r-big);padding:clamp(20px,4vw,40px)}
.kx .q-steps{list-style:none;display:flex;gap:6px;padding:0;margin:0 0 22px;flex-wrap:wrap}
.kx .q-steps li{flex:1 1 0;min-width:70px;font-size:13px;font-weight:700;border-top:5px solid rgba(43,27,63,.2);padding-top:6px}
.kx .q-steps li.on{border-color:var(--pink)}
.kx .q-step{border:0;padding:0;margin:0 0 8px;min-width:0}
.kx .q-legend{font-stretch:75%;font-weight:900;text-transform:uppercase;font-size:clamp(26px,3vw,34px);line-height:1;margin-bottom:18px;padding:0}
.kx .row2{display:grid;gap:0 16px}
.kx .chips{display:flex;flex-wrap:wrap;gap:8px}
.kx .chips label{position:relative}
.kx .chips input{position:absolute;opacity:0;inset:0;cursor:pointer;margin:0}
.kx .chips span{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border:2px solid rgba(43,27,63,.35);border-radius:999px;background:var(--white);font-weight:600;font-size:15px}
.kx .chips input:checked+span{background:var(--plum);color:var(--white);border-color:var(--plum)}
.kx .chips input:focus-visible+span{outline:3px solid var(--teal);outline-offset:2px}
.kx .pk-choices{display:grid;gap:8px}
.kx .pk-choice{position:relative}
.kx .pk-choice input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.kx .pk-choice span{display:block;padding:12px 16px;border:2px solid rgba(43,27,63,.35);border-radius:16px;background:var(--white);font-weight:600}
.kx .pk-choice small{display:block;font-weight:500;color:var(--muted);font-size:14px}
.kx .pk-choice input:checked+span{background:var(--yellow);border-color:var(--plum);box-shadow:4px 4px 0 var(--plum)}
.kx .pk-choice input:focus-visible+span{outline:3px solid var(--teal);outline-offset:2px}
.kx .ack__l{display:flex;gap:10px;align-items:flex-start;font-weight:600;cursor:pointer}
.kx .ack__l input{width:22px;height:22px;margin-top:2px;flex:none;accent-color:var(--plum)}
.kx .err{color:#a3122a;font-weight:700;font-size:14px}.kx .err:empty{display:none}
.kx [aria-invalid=true]{border-color:#a3122a!important}
.kx .q-nav{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
.kx .q-fine{font-size:14px;margin:14px 0 0;color:var(--muted)}
.kx .q-side{background:var(--yellow);color:var(--plum);border:2.5px solid var(--cream);border-radius:var(--r-big);padding:clamp(20px,3vw,32px)}
.kx .est-h{font-stretch:75%;font-weight:900;text-transform:uppercase;font-size:22px;margin:0 0 6px}
.kx .est-total{font-stretch:75%;font-weight:900;font-size:clamp(44px,6vw,64px);line-height:1;margin:0}
.kx .est-pp{font-weight:800;margin:6px 0 14px}
.kx .est-min{font-weight:800;margin:0}.kx .est-min:empty{display:none}
.kx .est-warn,.kx .est-note{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:8px}
.kx .est-warn li{background:var(--cream);border:2px solid var(--plum);border-radius:12px;padding:8px 12px;font-weight:700;font-size:15px}
.kx .est-note li{background:var(--white);border:2px solid var(--plum);border-left:8px solid var(--orange);border-radius:12px;padding:8px 12px;font-size:15px}
.kx .est-warn:empty,.kx .est-note:empty{display:none}
.kx .est-static p{font-weight:800;margin-bottom:6px}.kx .est-static ul{margin:0}
.kx .est-fine{font-size:14px;margin:12px 0 0}
.kx .thanks{background:var(--cream);color:var(--plum);border-radius:var(--r-big);padding:clamp(24px,4vw,44px)}
.kx .thanks h3{font-stretch:75%;font-weight:900;text-transform:uppercase;font-size:clamp(28px,3.4vw,40px);line-height:1;margin:0 0 12px}
@media (min-width:640px){.kx .row2{grid-template-columns:1fr 1fr}.kx .tiers{grid-template-columns:repeat(2,1fr)}}
@media (min-width:960px){.kx .est{grid-template-columns:1.5fr 1fr}.kx .q-side{position:sticky;top:20px}}
@media (min-width:1200px){.kx .tiers{grid-template-columns:repeat(4,1fr)}}
@media (prefers-reduced-motion:reduce){.kx .btn,.kx .btn:hover{transition:none;transform:none}}
`;

const radio = (name: string, v: string, label: string, checked: boolean) => `<label><input type="radio" name="${name}" value="${esc(v)}"${checked ? ' checked' : ''}><span>${label}</span></label>`;

const html = `<!-- Kreung LA · Packages + catering estimator (Square Online embed). Built from the kreungla.com site code (Nov 28, 2026).
     Sends quote requests to the "Kreung LA Catering Inquiry" Google Form. Prices and minimums live in the CONFIG near the bottom. -->
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
<style>${css}</style>
<section class="kx" id="estimate" aria-labelledby="kx-h">
 <div class="wrap">
  <h2 id="kx-h">What are you planning?</h2>
  <p class="lede">Pick a package, get a ballpark price right away, and send it over. We reply within 24 hours, usually the same day, with a real quote.</p>
  <div class="tiers">${tiers}
  </div>
  <p class="pk-note">${esc(packagesNote)} Minimums: ${esc(minimumsText)}.</p>

  <div class="est" data-est>
   <form class="q-main" novalidate>
    <p class="vh"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></p>
    <ol class="q-steps" aria-hidden="true" data-steps hidden><li class="on">Your event</li><li>Food and service</li><li>Details</li><li>Contact</li></ol>
    <p class="vh" aria-live="polite" data-step-announce></p>

    <fieldset class="q-step" data-step="1">
     <legend class="q-legend">1. Your event</legend>
     <div class="field"><span class="lbl" id="kx-lbl-type">Type of event</span>
      <div class="chips" role="radiogroup" aria-labelledby="kx-lbl-type">${eventTypes.map((t, i) => radio('event-type', t, esc(t), i === 0)).join('')}</div></div>
     <div class="row2">
      <div class="field"><label for="q-date">Event date</label><input id="q-date" name="event-date" type="date" required aria-describedby="q-date-err q-date-hint"><span class="hint" id="q-date-hint">Please book at least ${policies.leadTimeDays} days ahead.</span><span class="err" id="q-date-err"></span></div>
      <div class="field"><label for="q-time">Serving time</label><input id="q-time" name="event-time" type="time"></div>
     </div>
     <div class="row2">
      <div class="field"><label for="q-guests">Number of guests</label><input id="q-guests" name="guests" type="number" inputmode="numeric" min="1" step="1" value="50" required aria-describedby="q-guests-hint q-guests-err"><span class="hint" id="q-guests-hint">We cater for ${esc(policies.guestsLabel)} guests.</span><span class="err" id="q-guests-err"></span></div>
      <div class="field"><label for="q-loc">Event location</label><input id="q-loc" name="location" type="text" autocomplete="postal-code" placeholder="City or ZIP" required aria-describedby="q-loc-err"><span class="err" id="q-loc-err"></span></div>
     </div>
    </fieldset>

    <fieldset class="q-step" data-step="2">
     <legend class="q-legend">2. Food and service</legend>
     <div class="field"><span class="lbl" id="kx-lbl-pkg">Package</span>
      <div class="pk-choices" role="radiogroup" aria-labelledby="kx-lbl-pkg">${packages.map((p) => `<label class="pk-choice"><input type="radio" name="package" value="${p.id}"${p.popular ? ' checked' : ''}><span><b>${esc(p.name)}</b> $${p.price}/person<small>${esc(p.proteins)}. ${esc(p.sides)}.</small></span></label>`).join('')}</div></div>
     <div class="field"><span class="lbl" id="kx-lbl-svc">Service</span>
      <div class="chips" role="radiogroup" aria-labelledby="kx-lbl-svc">${radio('service', 'Drop-off', `Drop-off (delivery from $${policies.deliveryFrom})`, true)}${radio('service', 'Pickup', 'Pickup', false)}${radio('service', 'On-site grill', 'On-site grill', false)}</div></div>
     <div class="field"><span class="lbl" id="kx-lbl-drinks">Add drinks? <span class="hint">(bottled water, sodas, sparkling water; priced in your quote)</span></span>
      <div class="chips" role="radiogroup" aria-labelledby="kx-lbl-drinks">${radio('drinks', 'Yes', 'Yes', false)}${radio('drinks', 'No', 'No', true)}</div></div>
    </fieldset>

    <fieldset class="q-step" data-step="3">
     <legend class="q-legend">3. Details</legend>
     <div class="field"><label for="q-budget">Budget <span class="hint">(optional)</span></label><input id="q-budget" name="budget" type="text" placeholder="e.g. $2,000 or $30 per person"></div>
     <div class="field"><label for="q-diet">Dietary needs <span class="hint">(optional)</span></label><textarea id="q-diet" name="dietary" rows="3" placeholder="Vegan, allergies, how many of each"></textarea><span class="hint">${esc(policies.allergyNote)}</span></div>
     <div class="field"><label for="q-notes">Anything else? <span class="hint">(optional)</span></label><textarea id="q-notes" name="notes" rows="3" placeholder="Venue details, timing, questions"></textarea></div>
     <div class="field"><label for="q-heard">How did you hear about us?</label><select id="q-heard" name="heard-about"><option value="">Choose one</option>${heard.map((h) => `<option value="${esc(h)}">${esc(h)}</option>`).join('')}</select></div>
    </fieldset>

    <fieldset class="q-step" data-step="4">
     <legend class="q-legend">4. Contact</legend>
     <div class="row2">
      <div class="field"><label for="q-name">Your name</label><input id="q-name" name="name" type="text" autocomplete="name" required aria-describedby="q-name-err"><span class="err" id="q-name-err"></span></div>
      <div class="field"><label for="q-company">Company <span class="hint">(optional)</span></label><input id="q-company" name="company" type="text" autocomplete="organization"></div>
     </div>
     <div class="row2">
      <div class="field"><label for="q-email">Email</label><input id="q-email" name="email" type="email" autocomplete="email" required aria-describedby="q-email-err"><span class="err" id="q-email-err"></span></div>
      <div class="field"><label for="q-phone">Phone <span class="hint">(optional)</span></label><input id="q-phone" name="phone" type="tel" autocomplete="tel"></div>
     </div>
     <div class="field"><label class="ack__l"><input id="q-ack" name="acknowledge" type="checkbox" value="Yes" required aria-describedby="q-ack-err"> <span>I understand the minimums and fees, and I'd like a catering estimate.</span></label><span class="err" id="q-ack-err"></span></div>
    </fieldset>

    <div class="q-nav">
     <button class="btn q-back" type="button" data-back hidden>Back</button>
     <button class="btn btn--y" type="button" data-next hidden>Next</button>
     <button class="btn btn--y" type="submit" data-submit>Send my quote request</button>
    </div>
    <p class="q-fine">Sending this doesn't book anything. We reply within 24 hours, usually the same day. Questions? Text us at (562) 726-5072 or email kreungkitchen@gmail.com.</p>
   </form>

   <div role="region" class="q-side" aria-labelledby="kx-est-h">
    <h3 id="kx-est-h" class="est-h">Your estimate</h3>
    <div data-live hidden>
     <p class="est-total" aria-live="polite" data-total>$0</p>
     <p class="est-pp" data-pp></p>
     <p class="est-min" data-min></p>
     <ul class="est-warn" data-warn aria-live="polite"></ul>
     <ul class="est-note" data-notes aria-live="polite"></ul>
    </div>
    <div class="est-static" data-static>
     <p>How we price it:</p>
     <ul>
      <li>Food: guests × package price (${esc(packagePricesText)} per person).</li>
      <li>Minimums: ${esc(minimumsText)}.</li>
      <li>A production fee applies to drop-off orders for ${policies.productionFeeDropoffThreshold}+ guests and to on-site grilling.</li>
      <li>Delivery (from $${policies.deliveryFrom}), any production fee and sales tax are added to your quote.</li>
     </ul>
    </div>
    <p class="est-fine">Food only. Delivery (from $${policies.deliveryFrom}), any production fee and sales tax are added to your quote.</p>
   </div>
  </div>
 </div>
</section>
<script>
(function () {
  /* ===== CONFIG (prices, minimums, fees) ===== */
  var CFG = ${JSON.stringify(cfg)};
  /* ===== Google Form ("Kreung LA Catering Inquiry") — option text must match the form exactly ===== */
  var GF = ${JSON.stringify(gf)};
  var guestRange = ${GF.guestRange.toString()};
  var budgetFor = ${GF.budgetFor.toString()};
  var dietChoices = ${GF.dietChoices.toString()};
  var time12 = ${GF.time12.toString()};
  __SCRIPT__
})();
</script>
`;
writeFileSync('/home/claude/square-embed/template.html', html);
console.log('template ok', html.length);
