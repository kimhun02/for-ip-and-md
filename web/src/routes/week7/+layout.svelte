<script lang="ts">
  import type { Snippet } from "svelte";

  let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
  <title>Week 7 — Routing and data loading</title>
</svelte:head>

<nav class="week7-nav" aria-label="เมนูตัวอย่าง Week 7">
  <a href="/week7">หน้าทรัพยากร</a>
  <a href="/week7/account">หน้าบัญชีตัวอย่าง</a>
</nav>

{@render children()}

<style>
  :global(html:has(.week7-nav)),
  :global(html:has(.week7-nav) body),
  .week7-nav,
  .week7-nav :global(*),
  .week7-nav ~ :global(main),
  .week7-nav ~ :global(main *) {
    all: revert;
  }

  .week7-nav :global(a:any-link) {
    color: #0000ee;
  }
</style>
