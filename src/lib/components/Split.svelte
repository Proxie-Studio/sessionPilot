<script>
  import { onLoadIn } from '#lib/actions.js';
  /**
   * Headline with a word-by-word mask reveal. `em` renders an italic lead-in line
   * (used on the contact page), `text` is the regular part. Wrap words of `text` in
   * *asterisks* to render them as the serif-italic orange accent.
   */
  let { text, em = '', tag = 'h1', style = '' } = $props();
  const words = (s) => s.trim().split(/\s+/).filter(Boolean);
  const parse = (s) => {
    let on = false;
    return words(s).map((w) => {
      if (w.startsWith('*')) on = true;
      const out = { w: w.replace(/^\*|\*(?=\W*$)/g, ''), a: on };
      if (/\*\W*$/.test(w)) on = false;
      return out;
    });
  };
  const emWords = $derived(words(em));
  const parts = $derived(parse(text));
  const base = $derived(emWords.length);
</script>

<svelte:element this={tag} class="split" {style} use:onLoadIn>
  {#if em}<em>{#each emWords as w, i}<span class="w"><span style="--i:{i}">{w}</span></span>{' '}{/each}</em><br />{/if}
  {#each parts as p, i}<span class="w" class:acc={p.a}><span style="--i:{base + i}">{p.w}</span></span>{' '}{/each}
</svelte:element>
