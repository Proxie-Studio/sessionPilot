<script>
  import { TOOL_ICONS } from '#lib/data/toolIcons.js';
  let { slug, size = 20 } = $props();
</script>

<svg class="ticon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{@html TOOL_ICONS[slug] ?? ''}</svg>
