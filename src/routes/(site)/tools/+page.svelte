<script>
  import { base } from '#lib/base.js';
  import Split from '#lib/components/Split.svelte';
  import Btn from '#lib/components/Btn.svelte';
  import SecHead from '#lib/components/SecHead.svelte';
  import ToolIcon from '#lib/components/ToolIcon.svelte';
  import { GROUPS, toolsIn } from '#lib/data/tools.js';
</script>

<svelte:head>
  <title>Tools | SessionPilot</title>
  <meta name="description" content="Scheduling, time clock, POS, kitchen display, reservations, AI phone assistant and more, in one connected system for horeca." />
</svelte:head>

<section class="wrap">
  <div class="phero">
    <span class="eyebrow reveal">Tools</span>
    <Split text="Every tool your venue runs on, *connected.*" style="max-width:760px" />
    <p class="reveal" style="--d:.4s;max-width:480px">Plan your team, run service, look after guests and keep the back office in order. Sixteen tools, one login.</p>
    <div class="btn-row reveal" style="--d:.5s">
      <Btn href="{base}/contact" label="Book a demo" extra="btn-sm" />
      <Btn href="{base}/pricing" label="See pricing" cls="btn-light" extra="btn-sm" />
    </div>
  </div>
</section>

{#each GROUPS as g, gi}
  <section class="wrap" style="padding-top:{gi ? 100 : 40}px">
    <SecHead eyebrow={g.name} title={g.line} />
    <div class="icards tgrid">
      {#each toolsIn(g.key) as t, i}
        <a class="icard xcard reveal" style="--d:{(i % 3) * 0.08}s" href="{base}/tools/{t.slug}">
          <div class="bd">
            <span class="xi"><ToolIcon slug={t.slug} size={22} /></span>
            <h3>{t.name}</h3>
            <p>{t.menu}</p>
            <span class="link-arrow">Explore {t.name.toLowerCase()} →</span>
          </div>
        </a>
      {/each}
    </div>
  </section>
{/each}

<section class="wrap">
  <div class="or-band reveal" style="margin-top:110px">
    <h2>See it on your own floor.</h2>
    <p>Book a 20-minute demo and we’ll show you the tools your venue needs.</p>
    <Btn href="{base}/contact" label="Book a demo" extra="btn-sm" />
  </div>
</section>
