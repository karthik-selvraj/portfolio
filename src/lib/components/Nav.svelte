<script lang="ts">
  import { nav, profile } from '../data';
  let menuOpen = $state(false);
</script>

<header class="sticky top-0 z-50 border-b border-border-soft/80 bg-ink/85 backdrop-blur-md">
  <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
    <a href="#top" class="font-mono text-sm tracking-wide text-text hover:text-teal transition-colors">
      <span class="text-teal">ks</span><span class="text-muted-2">://</span>portfolio
    </a>

    <nav class="hidden items-center gap-8 md:flex">
      {#each nav as item}
        <a
          href={item.href}
          class="font-mono text-xs uppercase tracking-wider text-muted hover:text-teal transition-colors"
        >
          {item.label}
        </a>
      {/each}
      <span class="flex items-center gap-2 rounded-full border border-teal-soft bg-teal-soft px-3 py-1">
        <span class="relative flex h-1.5 w-1.5">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60"></span>
          <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal"></span>
        </span>
        <span class="font-mono text-[0.65rem] uppercase tracking-wider text-teal">{profile.availability}</span>
      </span>
    </nav>

    <button
      class="flex h-9 w-9 items-center justify-center rounded-md border border-border text-text md:hidden"
      aria-label="Toggle menu"
      aria-expanded={menuOpen}
      onclick={() => (menuOpen = !menuOpen)}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        {#if menuOpen}
          <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        {:else}
          <path d="M2 5H16M2 9H16M2 13H16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        {/if}
      </svg>
    </button>
  </div>

  {#if menuOpen}
    <nav class="flex flex-col gap-1 border-t border-border-soft bg-ink-soft px-6 py-4 md:hidden">
      {#each nav as item}
        <a
          href={item.href}
          class="rounded-md px-2 py-2 font-mono text-xs uppercase tracking-wider text-muted hover:bg-surface hover:text-teal"
          onclick={() => (menuOpen = false)}
        >
          {item.label}
        </a>
      {/each}
    </nav>
  {/if}
</header>
