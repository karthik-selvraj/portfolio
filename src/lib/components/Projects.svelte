<script lang="ts">
  import { projects } from '../data';
  import { reveal } from '../actions/reveal';
</script>

<section id="projects" class="border-t border-border-soft px-6 py-20 md:py-28">
  <div class="mx-auto max-w-6xl">
    <div use:reveal class="mb-3 flex items-baseline gap-3">
      <span class="section-id">04</span>
      <h2 class="font-display text-2xl font-semibold text-text md:text-3xl">Projects</h2>
    </div>
    <p use:reveal class="mb-12 max-w-xl text-sm text-muted-2">
      Presented the way I actually catalog them at work — as registry entries, since cataloging AI
      assets is literally one of the platforms I built.
    </p>

    <div class="grid gap-5 sm:grid-cols-2">
      {#each projects as project, i}
        <article
          use:reveal={i * 60}
          class="group rounded-lg border border-border-soft bg-surface/60 p-6 transition-colors hover:border-teal/40"
        >
          <div class="flex items-center justify-between">
            <span class="font-mono text-xs tracking-wider text-muted-2">{project.id}</span>
            <span
              class="rounded-full border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider"
              class:border-teal-soft={project.status === 'Production'}
              class:bg-teal-soft={project.status === 'Production'}
              class:text-teal={project.status === 'Production'}
              class:border-amber-soft={project.status === 'Internal Tool'}
              class:bg-amber-soft={project.status === 'Internal Tool'}
              class:text-amber={project.status === 'Internal Tool'}
            >
              {project.status}
            </span>
          </div>

          <h3 class="mt-3 font-display text-lg font-semibold text-text group-hover:text-teal transition-colors">
            {project.name}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-muted-2">{project.description}</p>

          <div class="mt-4 flex flex-wrap gap-1.5">
            {#each project.tags as tag}
              <span class="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-[0.7rem] text-muted">
                {tag}
              </span>
            {/each}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>
