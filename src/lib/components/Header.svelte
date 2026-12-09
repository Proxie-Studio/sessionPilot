<script>
  import { base } from '#lib/base.js';
  import { page } from '$app/state';
  import { afterNavigate } from '$app/navigation';
  import { NAV, APP } from '#lib/site.js';
  import Btn from './Btn.svelte';
  import ToolIcon from './ToolIcon.svelte';
  import { hoverPill } from '#lib/actions.js';
  import { GROUPS, toolsIn } from '#lib/data/tools.js';

  let scrolled = $state(false);
  // Mega-menu spans the whole floating bar: measure it relative to the Tools item on open.
  let mega = $state({ left: 0, width: 0 });
  function placeMega(node) {
    const place = () => {
      const dd = node.getBoundingClientRect();
      const bar = node.closest('.nav-in').getBoundingClientRect();
      mega = { left: bar.left - dd.left, width: bar.width };
    };
    node.addEventListener('pointerenter', place);
    node.addEventListener('focusin', place);
    return {
      destroy() {
        node.removeEventListener('pointerenter', place);
        node.removeEventListener('focusin', place);
      }
    };
  }
  let open = $state(false); // mobile menu
  const path = $derived(page.url.pathname.slice(base.length).replace(/\/$/, '') || '/');
  // Industry sub-pages highlight "Industries", card fees highlights "POS"
  const current = $derived(
    ['/restaurants', '/hotels', '/hospitality'].includes(path)
      ? '/industries'
      : path === '/card-fees-explainer'
        ? '/pos'
        : path.startsWith('/article')
          ? '/article'
          : path.startsWith('/tools')
            ? '/tools'
            : path
  );
  // Flat list for the mobile menu (sub-pages indented under their parent)
  const flat = NAV.flatMap((n) => [{ ...n, sub: false }, ...(n.children ?? []).map((c) => ({ ...c, sub: true }))]);

  afterNavigate(() => (open = false));
</script>

<svelte:window
  onscroll={() => (scrolled = scrollY > 40)}
  onkeydown={(e) => e.key === 'Escape' && (open = false)}
  onresize={() => innerWidth > 1000 && (open = false)}
/>

<header class="nav" class:scrolled class:menu-open={open}>
  <div class="wrap nav-in">
    <a href="{base}/" class="logo"><img src="{base}/assets/LBPIdUJOxnjdmfjUONPoNOlkRg.png" alt="Session Pilot" /></a>
    <nav class="links" use:hoverPill>
      {#each NAV as n, i}
        {#if i}<i></i>{/if}
        {#if n.mega}
          <!-- Tools mega-menu: four groups as columns; opens on hover and keyboard focus -->
          <div class="dd mega" use:placeMega>
            <a href={base + n.href} class:cur={current === n.href} aria-haspopup="true">{n.label}</a>
            <div class="dd-menu mega-menu" style="--ml:{mega.left}px;--mw:{mega.width || 1000}px">
              <div class="mega-in">
                <div class="mega-cols">
                  {#each GROUPS as g}
                    <div class="mega-col">
                      <span class="mega-h">{g.name}</span>
                      {#each toolsIn(g.key) as t}
                        <a href="{base}/tools/{t.slug}" class:on={path === '/tools/' + t.slug}>
                          <span class="mi"><ToolIcon slug={t.slug} size={18} /></span>
                          <span class="mt"><b>{t.name}</b><small>{t.menu}</small></span>
                        </a>
                      {/each}
                    </div>
                  {/each}
                </div>
                <a class="mega-all" href="{base}/tools">See all tools <span>→</span></a>
              </div>
            </div>
          </div>
        {:else if n.children}
          <!-- Same look as the Tools mega-menu, items in one row. Opens on hover and keyboard focus. -->
          <div class="dd">
            <a href={base + n.href} class:cur={current === n.href} aria-haspopup="true">{n.label}</a>
            <div class="dd-menu mega-menu mega-sm" style="--n:{n.children.length}">
              <div class="mega-in">
                <div class="mega-col">
                  <span class="mega-h">{n.label}</span>
                  {#each n.children as c}
                    <a href={base + c.href} class:on={path === c.href}>
                      <span class="mi"><ToolIcon slug={c.icon} size={18} /></span>
                      <span class="mt"><b>{c.label}</b><small>{c.line}</small></span>
                    </a>
                  {/each}
                </div>
                <a class="mega-all" href={base + n.href}>See all {n.label.toLowerCase()} <span>→</span></a>
              </div>
            </div>
          </div>
        {:else}
          <a href={base + n.href} class:cur={current === n.href}>{n.label}</a>
        {/if}
      {/each}
    </nav>
    <Btn href={APP} label="Customer Login" extra="btn-sm" />
    <button class="menu-btn" class:open aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mnav" onclick={() => (open = !open)}>
      <span></span><span></span>
    </button>
    <span class="nav-progress" aria-hidden="true"></span>
  </div>
  <nav id="mnav" class="mnav" class:open aria-hidden={!open} inert={!open}>
    <ul class="wrap">
      {#each flat as n, i}
        <li class:sub={n.sub} style="--i:{i}">
          <a href={base + n.href} class:cur={n.sub ? path === n.href : current === n.href}>{n.label}</a>
        </li>
      {/each}
      <li class="mcta" style="--i:{flat.length}"><Btn href={APP} label="Customer Login" extra="btn-sm" /></li>
    </ul>
  </nav>
</header>
