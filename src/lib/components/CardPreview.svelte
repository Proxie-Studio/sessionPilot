<script>
  /* Live-rendered previews for the "Built for Restaurant Operations" cards.
     Rendered as HTML/SVG instead of raster images so text stays sharp at any size / pixel density. */
  import { base } from '#lib/base.js';

  let { kind } = $props();

  const plan = [
    ['Create daily checklist', true],
    ['Assign task to team', true],
    ['Log food safety check', true],
    ['Send shift update', true],
    ['Generate operations report', false]
  ];
</script>

<div class="cp cp-{kind}" aria-hidden="true">
  {#if kind === 'checklists'}
    <div class="bubble">
      <b>I’ve got your operations covered.</b>
      <span>No need to repeat. Let’s get things done.</span>
    </div>
    <div class="app-icon"><span><img src="{base}/assets/LBPIdUJOxnjdmfjUONPoNOlkRg.png" alt="" /></span></div>

  {:else if kind === 'sops'}
    <div class="panel">
      <h4>SessionPilot plan</h4>
      <ul>
        {#each plan as [label, done]}
          <li class:done><i></i>{label}</li>
        {/each}
      </ul>
    </div>

  {:else if kind === 'communication'}
    <div class="flow">
      <span class="tile">
        <svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2" /><rect x="9" y="2.5" width="6" height="3" rx="1" /><path d="M8 10l1.2 1.2L11 9.4M8 15l1.2 1.2L11 14.4M13.5 10.3H16M13.5 15.3H16" /></svg>
      </span>
      <span class="dots"><i></i><i></i><i></i><i></i></span>
      <span class="tile">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.2" /><path d="M5.5 19c.6-3.3 3.2-5.2 6.5-5.2s5.9 1.9 6.5 5.2M5.3 7.6a2.2 2.2 0 0 0-.5 3.8M18.7 7.6a2.2 2.2 0 0 1 .5 3.8M2.8 16.8c.4-1.5 1.4-2.5 2.7-3M21.2 16.8c-.4-1.5-1.4-2.5-2.7-3" /></svg>
      </span>
      <span class="dots"><i></i><i></i><i></i><i></i></span>
      <span class="tile">
        <svg viewBox="0 0 24 24"><path d="M4 20v-3.5h2.5V20M10 20v-6h2.5v6M16 20v-8.5h2.5V20M3.5 12.5l5-5 3.5 3.5 7.5-7.5M15.5 3.5h4v4" /></svg>
      </span>
    </div>
    <div class="status"><i class="live"></i><b>142 tasks completed</b><i class="sep"></i><span>Just now</span></div>

  {:else if kind === 'visibility'}
    <div class="wk wk-1">
      <h5><i></i>Week 1</h5>
      <div class="tx">Set up opening checklist for the restaurant — short, clear, and assign to the morning shift.</div>
    </div>
    <div class="prog"><i></i><i></i><i></i><i class="off"></i><i class="off"></i><span>In progress</span></div>
    <div class="wk wk-2">
      <h5><i></i>Week 2</h5>
      <div class="wk-row">
        <div class="tx">Roll out to the full team and track daily task completion.</div>
        <span class="check"><svg viewBox="0 0 16 16"><path d="M3.8 8.3l2.7 2.7 5.7-5.8" /></svg></span>
      </div>
    </div>
  {/if}
</div>

<style>
  .cp{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;color:var(--ink);font-family:var(--sans);
    background:radial-gradient(120% 90% at 50% 0%,#fbfaf8 0%,#f1f0ec 100%)}
  .cp :global(*){box-sizing:border-box}
  /* shared white surface */
  .bubble,.panel,.tile,.status,.wk{background:#fff;box-shadow:0 0 0 1px rgba(37,31,25,.05),0 10px 24px -12px rgba(37,31,25,.22)}

  /* 01 — checklists: assistant bubble */
  .cp-checklists{align-items:stretch;padding:14px 18px}
  .bubble{align-self:flex-end;max-width:290px;padding:14px 16px;border-radius:16px;display:grid;gap:5px}
  .bubble b{font-size:16px;font-weight:600;letter-spacing:-.02em;line-height:1.2}
  .bubble span{font-size:13.5px;line-height:1.35;color:var(--ink2)}
  .app-icon{width:46px;height:46px;margin-top:-6px;border-radius:12px;background:#1d1a17;display:grid;place-items:center;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 18px -8px rgba(37,31,25,.5)}
  .app-icon span{width:23px;height:26px;overflow:hidden;display:block}
  .cp .app-icon img{height:26px;width:auto;max-width:none;filter:invert(1)}

  /* 02 — SOPs: plan checklist */
  .panel{width:100%;max-width:290px;padding:12px 16px 10px;border-radius:14px}
  .panel h4{font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;padding-bottom:8px;margin-bottom:6px;border-bottom:1px dashed #d9d4ce}
  .panel ul{display:grid;gap:2px}
  .panel li{display:flex;align-items:center;gap:10px;font-size:13.5px;line-height:1.2;padding:4px 0;color:var(--mute)}
  .panel li i{width:16px;height:16px;flex:none;border-radius:5px;border:1.5px solid #c9c2ba}
  .panel li.done{color:var(--ink)}
  .panel li.done i{border-color:#1d1a17;background:#1d1a17 no-repeat center/11px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.4l2.8 2.8 6.2-6.4' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}

  /* 03 — communication: flow + live status */
  .cp-communication{gap:22px}
  .flow{display:flex;align-items:center;gap:10px}
  .tile{width:62px;height:62px;border-radius:16px;display:grid;place-items:center}
  .tile svg{width:30px;height:30px;fill:none;stroke:#1d1a17;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
  .dots{display:flex;gap:5px}
  .dots i{width:5px;height:5px;border-radius:50%;background:#1d1a17}
  .dots i:last-child{background:#c9c2ba}
  .status{display:flex;align-items:center;gap:9px;padding:9px 16px;border-radius:999px;white-space:nowrap}
  .status b{font-size:14px;font-weight:500;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
  .status span{font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}
  .status .live{width:9px;height:9px;border-radius:50%;background:var(--or);box-shadow:0 0 0 3px rgba(244,141,22,.18)}
  .status .sep{width:4px;height:4px;border-radius:50%;background:#c9c2ba}

  /* 04 — visibility: weekly rollout */
  .cp-visibility{align-items:stretch;gap:7px;padding:12px 14px}
  .wk{width:84%;max-width:300px;padding:9px 13px 10px;border-radius:13px}
  .wk-2{align-self:flex-end}
  .wk h5{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;padding-bottom:6px;margin-bottom:6px;border-bottom:1px dashed #d9d4ce}
  .wk h5 i{width:7px;height:7px;border-radius:50%;background:#1d1a17}
  .wk .tx{font-size:12.5px;line-height:1.32;color:var(--ink)}
  .wk-row{display:flex;align-items:center;gap:10px}
  .check{width:24px;height:24px;flex:none;border-radius:50%;background:#1d1a17;display:grid;place-items:center}
  .check svg{width:13px;height:13px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
  .prog{display:flex;align-items:center;justify-content:center;gap:6px}
  .prog i{width:7px;height:7px;border-radius:50%;background:#1d1a17}
  .prog i.off{background:#d3ccc4}
  .prog span{margin-left:5px;font-size:12px;color:var(--ink2)}
</style>
