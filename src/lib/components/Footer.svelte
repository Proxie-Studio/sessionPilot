<script>
  import { base } from '#lib/base.js';
  import { LINKEDIN, APPSTORE, PLAY } from '#lib/site.js';
  import Btn from './Btn.svelte';
  import { GROUPS, toolsIn } from '#lib/data/tools.js';
  // [left %, top (px / 1.6), opacity] of the blinking squares rising above the big wordmark
  const spots = [[16,6,.5],[22,2,1],[27,4,.4],[35,0,.7],[44,5,.6],[49,1,1],[56,9,.5],[63,3,.4],[72,4,.6],[79,0,.8],[86,6,.4]];
  const cols = [
    ['Product', [['Features', '/features'], ['POS', '/pos'], ['Integrations', '/intergrations'], ['Tools', '/tools'], ['Pricing', '/pricing']]],
    ['Industries', [['Restaurants', '/restaurants'], ['Hotels', '/hotels'], ['Hospitality', '/hospitality']]],
    ['Company', [['About', '/'], ['Contact', '/contact'], ['Testimonials', '/testimonials'], ['Articles', '/article'], ['Careers', '/']]],
    ['Legal', [['Privacy Policy', '/privacy-policy'], ['Terms & Conditions', '/terms-conditions']]]
  ];
  const word = 'Session Pilot';
</script>

<footer class="foot">
  <div class="wrap">
    <div class="foot-cta reveal">
      <div>
        <span class="eyebrow">Ready when you are</span>
        <h3>Every shift, every store, <em>one platform.</em></h3>
      </div>
      <div class="foot-cta-btns">
        <Btn href="{base}/contact" label="Book a Demo" />
        <Btn href="{base}/pricing" label="View pricing" cls="btn-glass" />
      </div>
    </div>
    <div class="foot-top">
      <div class="foot-brand">
        <a href="{base}/" class="logo"><img src="{base}/assets/LBPIdUJOxnjdmfjUONPoNOlkRg.png" alt="Session Pilot" /></a>
        <p>Restaurant operations, simplified. Checklists, SOPs, scheduling, attendance and payroll-ready reports in one place.</p>
        <div class="social">
          <a href={LINKEDIN} aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="18" height="18" fill="#68615a"><path d="M4.5 8.5h3.4V20H4.5zM6.2 3a2 2 0 110 4 2 2 0 010-4zM10 8.5h3.2v1.6c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.3 2.4 4.3 5.5V20h-3.4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V20H10z" /></svg></a>
          <a href={APPSTORE} aria-label="Download on the App Store"><svg viewBox="0 0 24 24" width="18" height="18" fill="#68615a"><path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.2-.8c-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8 2.1-1.2 2.9-2.4c.9-1.3 1.3-2.6 1.3-2.7 0 0-2.5-1-2.6-3.9zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" /></svg></a>
          <a href={PLAY} aria-label="Get it on Google Play"><svg viewBox="0 0 24 24" width="17" height="17" fill="#68615a"><path d="M12.2 10.3v3.6h5.1c-.2 1.3-1.5 3.8-5.1 3.8-3.1 0-5.6-2.6-5.6-5.7s2.5-5.7 5.6-5.7c1.8 0 2.9.8 3.6 1.4l2.4-2.4C16.7 3.9 14.7 3 12.2 3 7.1 3 3 7.1 3 12.2s4.1 9.2 9.2 9.2c5.3 0 8.8-3.7 8.8-8.9 0-.6-.1-1.1-.2-1.6h-8.6z" /></svg></a>
        </div>
      </div>
      <div class="foot-cols">
        {#each cols as [h, links]}
          <div><h5>{h}</h5>{#each links as [l, href]}<a href="{base}{href}">{l}</a>{/each}</div>
        {/each}
      </div>
    </div>
    <!-- Every Tools page, grouped like the mega-menu -->
    <div class="foot-tools">
      <a class="foot-tools-h" href="{base}/tools">Tools</a>
      <div class="foot-cols">
        {#each GROUPS as g}
          <div><h5>{g.name}</h5>{#each toolsIn(g.key) as t}<a href="{base}/tools/{t.slug}">{t.name}</a>{/each}</div>
        {/each}
      </div>
    </div>
    <div class="foot-big">
      <div class="foot-word reveal" aria-hidden="true">
        {#each word as ch, i}<span style="--i:{i}">{ch === ' ' ? ' ' : ch}</span>{/each}
      </div>
      <span class="px">
        {#each spots as [l, t, o], i}
          <i style="left:{l}%;top:{t * 1.6}px;opacity:{o};animation-delay:{(i * 0.37) % 3}s;background:{o < 0.6 ? '#f2b265' : '#f48d16'}"></i>
        {/each}
      </span>
      <div class="foot-bot"><span>© 2026 Session Pilot · Nijmegen, NL</span><a href="#top">Back to top ↑</a></div>
    </div>
  </div>
</footer>
