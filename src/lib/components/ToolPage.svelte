<script>
  import { base } from '#lib/base.js';
  import { marquee, scrollProgress } from '#lib/actions.js';
  import { toolBySlug, groupOf } from '#lib/data/tools.js';
  import { LOGOS } from '#lib/data/logos.js';
  import Split from './Split.svelte';
  import Btn from './Btn.svelte';
  import SecHead from './SecHead.svelte';
  import FaqList from './FaqList.svelte';
  import ToolIcon from './ToolIcon.svelte';
  import ToolVisual from './ToolVisual.svelte';

  /**
   * One Tools page, eight blocks (brief SP-WEB-TOOLS-01, "The page anatomy"):
   * hero · logo bar · two story blocks · testimonials · feature cards · connected system · FAQ · closing CTA.
   */
  let { tool } = $props();

  const em = (s) => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
  const pad = (n) => String(n).padStart(2, '0');

  const related = $derived(tool.related.map((s) => toolBySlug[s]));
</script>

<svelte:head>
  <title>{tool.name} | SessionPilot</title>
  <meta name="description" content={tool.sub} />
</svelte:head>

<!-- 01 Hero -->
<section class="wrap">
  <div class="phero">
    <span class="eyebrow reveal">{tool.label}</span>
    <Split text={tool.h1} style="max-width:820px" />
    <p class="reveal" style="--d:.4s;max-width:500px">{tool.sub}</p>
    <div class="btn-row reveal" style="--d:.5s">
      <Btn href="{base}/contact" label="Book a demo" extra="btn-sm" />
      <Btn href="{base}/pricing" label="See pricing" cls="btn-light" extra="btn-sm" />
    </div>
  </div>
  {#if tool.hero}
    <div class="panel hero-panel reveal" use:scrollProgress><img src="{base}/assets/{tool.hero}" alt="{tool.label} screenshot" /></div>
  {:else}
    <div class="panel tool-hero reveal"><ToolVisual main={tool.slug} sides={tool.related.slice(0, 2)} caption={tool.menu} /></div>
  {/if}
</section>

<!-- 02 Logo bar -->
<section class="wrap">
  <p class="trusted reveal"><span>Trusted by restaurants, cafés, hotels and restaurant groups.</span></p>
  <div class="marquee logos" aria-hidden="true">
    <div class="track" use:marquee={{ secs: 40 }}>
      {#each LOGOS as [src, alt]}<img src="{base}/assets/{src}" {alt} />{/each}
    </div>
  </div>
</section>

<!-- 03 Story blocks -->
{#if tool.stories.length}
  <section class="wrap sec">
    {#each tool.stories as s, i}
      <article class="frow story reveal" class:flip={i % 2}>
        <div class="tx">
          <span class="snum">{pad(i + 1)}</span>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </div>
        <div class="pn" class:vis={!s.img}>
          {#if s.img}
            <img src="{base}/assets/{s.img}" alt="" />
          {:else}
            <ToolVisual main={tool.slug} sides={tool.related.slice(i * 2, i * 2 + 2)} caption={s.t} />
          {/if}
        </div>
      </article>
    {/each}
  </section>
{/if}

<!-- 04 Testimonials (real customers only) -->
{#if tool.quotes.length}
  <section class="wrap sec">
    <div class="center-head">
      <span class="eyebrow reveal">Customers</span>
      <h2 class="h2 reveal" style="--d:.08s">Why operators choose {tool.label}</h2>
    </div>
    <div class="tst-grid">
      {#each tool.quotes as qt, i}
        <figure class="t reveal" style="--d:{i * 0.08}s">
          <blockquote>{qt.q}</blockquote>
          <figcaption>{#if qt.avatar}<img src="{base}/assets/{qt.avatar}" alt="" />{/if}<div><b>{qt.who}</b><span>{qt.role}</span></div></figcaption>
        </figure>
      {/each}
    </div>
  </section>
{/if}

<!-- 05 Feature cards -->
{#if tool.cards.length}
  <section class="wrap sec">
    <SecHead eyebrow={tool.cardsEyebrow ?? `${tool.name} features`} title={em(tool.cardsTitle ?? 'Built for the way *horeca works.*')} />
    <div class="minis fcards">
      {#each tool.cards as [t, d], i}
        <article class="mini reveal" style="--d:{(i % 3) * 0.08}s">
          <span class="fnum">{pad(i + 1)}</span>
          <div><h3>{t}</h3><p>{d}</p></div>
        </article>
      {/each}
    </div>
  </section>
{/if}

<!-- 06 Connected system -->
<section class="wrap sec">
  <div class="center-head">
    <span class="eyebrow reveal">One connected system</span>
    <h2 class="h2 reveal" style="--d:.08s;max-width:640px">Everything you need in <em>one connected system.</em></h2>
  </div>
  <div class="xcards">
    {#each related as r, i}
      <a class="icard xcard reveal" style="--d:{i * 0.08}s" href="{base}/tools/{r.slug}">
        <span class="tag">{groupOf(r).name}</span>
        <div class="bd">
          <span class="xi"><ToolIcon slug={r.slug} size={22} /></span>
          <h3>{r.name}</h3>
          <p>{r.menu}</p>
          <span class="link-arrow">Explore {r.name.toLowerCase()} →</span>
        </div>
      </a>
    {/each}
  </div>
  <p class="xall reveal"><a class="link-arrow" href="{base}/tools">See all sixteen tools →</a></p>
</section>

<!-- 07 FAQ -->
{#if tool.faq.length}
  <section class="wrap" style="padding-top:120px">
    <div class="narrow-faq">
      <h2 class="reveal">Questions, answered.</h2>
      <FaqList items={tool.faq} />
    </div>
  </section>
{/if}

<!-- 08 Closing CTA -->
<section class="wrap">
  <div class="or-band reveal" style="margin-top:100px">
    <h2>Run your venue on Session Pilot.</h2>
    <p>Book a 20-minute demo and see {tool.label} on your own floor.</p>
    <div class="btn-row">
      <Btn href="{base}/contact" label="Book a demo" extra="btn-sm" />
      <Btn href="{base}/pricing" label="See pricing" cls="btn-light" extra="btn-sm" />
    </div>
  </div>
</section>
