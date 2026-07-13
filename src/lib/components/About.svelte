<script lang="ts">
  import { profile } from '../data';
  import { reveal } from '../actions/reveal';

  const fields: [string, string][] = [
    ['name', profile.name],
    ['role', profile.role],
    ['location', profile.location],
    ['focus', profile.focus],
    ['status', profile.availability],
  ];
</script>

<section id="about" class="px-6 py-20 md:py-28">
  <div class="mx-auto max-w-6xl">
    <div use:reveal class="mb-12 flex items-baseline gap-3">
      <span class="section-id">01</span>
      <h2 class="font-display text-2xl font-semibold text-text md:text-3xl">About</h2>
    </div>

    <div class="grid gap-10 md:grid-cols-5 md:gap-14">
      <div use:reveal class="md:col-span-3">
        <p class="text-lg leading-relaxed text-muted">
          I'm a full stack engineer who spends most of my time in the space between
          <span class="text-text">enterprise data</span> and the people who need to make sense of it —
          clinical dashboards, governance tooling, and lately, AI agents that do some of that
          reasoning automatically.
        </p>
        <p class="mt-5 leading-relaxed text-muted-2">
          Over the last five years that's meant shipping a low-code dashboard platform used across
          multiple business units, building the internal registry that governs how our AI agents and
          prompts are managed, and most recently, an enterprise RAG assistant on Azure AI Foundry that
          answers employee questions in under five seconds. I care about interfaces that stay usable
          once the data gets messy, and backends that don't fall over when they do.
        </p>
        <p class="mt-5 leading-relaxed text-muted-2">
          Outside of shipping features, I run internal React training for the team — something I'd
          like to keep doing wherever I land next.
        </p>
      </div>

      <div use:reveal={100} class="md:col-span-2">
        <div class="overflow-hidden rounded-lg border border-border bg-surface shadow-lg shadow-black/20">
          <div class="flex items-center gap-2 border-b border-border-soft bg-surface-2 px-4 py-2.5">
            <span class="h-2.5 w-2.5 rounded-full bg-amber/70"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-teal/70"></span>
            <span class="ml-2 font-mono text-xs text-muted-2">profile.json</span>
          </div>
          <div class="px-5 py-4 font-mono text-[0.8rem] leading-7">
            <span class="text-muted-2">{'{'}</span>
            {#each fields as [key, value], i}
              <div class="pl-4">
                <span class="text-teal">"{key}"</span><span class="text-muted-2">:</span>
                <span class="text-amber">"{value}"</span>{i < fields.length - 1 ? ',' : ''}
              </div>
            {/each}
            <span class="text-muted-2">{'}'}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
