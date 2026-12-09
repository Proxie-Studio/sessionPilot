<script>
  import ToolPage from '#lib/components/ToolPage.svelte';
  let { data } = $props();
</script>

<!-- keyed so reveal animations replay when moving between tool pages -->
{#key data.tool.slug}
  <ToolPage tool={data.tool} />
{/key}
