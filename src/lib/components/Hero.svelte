<script lang="ts">
  import { profile, stats } from '../data';
  import { reveal } from '../actions/reveal';
</script>

<section id="top" class="relative overflow-hidden px-6 pb-20 pt-20 md:pt-28">
  <!-- faint schematic grid, signals "console" without shouting it -->
  <div
    class="pointer-events-none absolute inset-0 opacity-[0.05]"
    style="background-image: linear-gradient(var(--color-teal) 1px, transparent 1px), linear-gradient(90deg, var(--color-teal) 1px, transparent 1px); background-size: 56px 56px;"
    aria-hidden="true"
  ></div>

  <div class="relative mx-auto max-w-6xl">
    <div use:reveal>
      <p class="eyebrow mb-5">// full_stack_engineer · ai_systems</p>

      <h1 class="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl md:text-6xl">
        {profile.name}
      </h1>

      <p class="mt-4 max-w-2xl text-lg text-muted md:text-xl">
        Building enterprise dashboards and <span class="text-teal">AI-powered systems</span> —
        from clinical analytics platforms to RAG agents on Azure AI Foundry.
      </p>

      <p class="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-2">
        {profile.summary}
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          class="rounded-md bg-teal px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_0_3px_var(--color-teal-soft)]"
        >
          View projects
        </a>
        <a
          href="#contact"
          class="rounded-md border border-border px-5 py-2.5 font-mono text-sm text-text transition-colors hover:border-teal hover:text-teal"
        >
          Get in touch
        </a>
      </div>
    </div>

    <div use:reveal={120} class="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border-soft bg-border-soft sm:grid-cols-3">
      {#each stats as stat}
        <div class="bg-surface px-6 py-5">
          <p class="font-display text-3xl font-semibold text-teal">{stat.value}</p>
          <p class="mt-1 text-xs text-muted">{stat.label}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
