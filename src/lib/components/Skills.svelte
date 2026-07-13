<script lang="ts">
  import { skillGroups } from '../data';
  import { reveal } from '../actions/reveal';
</script>

<section id="skills" class="border-t border-border-soft px-6 py-20 md:py-28">
  <div class="mx-auto max-w-6xl">
    <div use:reveal class="mb-12 flex items-baseline gap-3">
      <span class="section-id">02</span>
      <h2 class="font-display text-2xl font-semibold text-text md:text-3xl">Skills</h2>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      {#each skillGroups as group, i}
        <div use:reveal={i * 70} class="rounded-lg border border-border-soft bg-surface/60 p-6">
          <h3 class="eyebrow mb-4">{group.label}</h3>
          <div class="flex flex-wrap gap-2">
            {#each group.items as item}
              <span
                class="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[0.78rem] text-muted transition-colors hover:border-teal hover:text-teal"
              >
                {item}
              </span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
