<script>
  import ToolIcon from './ToolIcon.svelte';
  /**
   * Stand-in for a product screenshot: the tool's icon linked to two related tools, with a
   * caption chip. Used until design delivers screenshots (brief task 05).
   */
  let { main, sides = [], caption = '' } = $props();
</script>

<div class="tv" aria-hidden="true">
  <div class="tv-row">
    {#if sides[0]}<span class="tv-tile sm"><ToolIcon slug={sides[0]} size={30} /></span><span class="tv-dots"><i></i><i></i><i></i><i></i></span>{/if}
    <span class="tv-tile main"><ToolIcon slug={main} size={44} /></span>
    {#if sides[1]}<span class="tv-dots"><i></i><i></i><i></i><i></i></span><span class="tv-tile sm"><ToolIcon slug={sides[1]} size={30} /></span>{/if}
  </div>
  {#if caption}<div class="tv-cap"><i></i>{caption}</div>{/if}
</div>
