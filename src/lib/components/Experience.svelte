<script lang="ts">
  import { experience } from '../data';
  import { reveal } from '../actions/reveal';
</script>

<section id="experience" class="border-t border-border-soft px-6 py-20 md:py-28">
  <div class="mx-auto max-w-6xl">
    <div use:reveal class="mb-12 flex items-baseline gap-3">
      <span class="section-id">03</span>
      <h2 class="font-display text-2xl font-semibold text-text md:text-3xl">Experience</h2>
    </div>

    <div class="relative border-l border-border pl-8 sm:pl-10">
      {#each experience as job, i}
        <div use:reveal={i * 60} class="relative pb-12 last:pb-0">
          <span
            class="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full sm:-left-[calc(2.5rem+5px)]"
            class:bg-teal={job.current}
            class:bg-muted-2={!job.current}
          ></span>

          <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 class="font-display text-lg font-semibold text-text">{job.role}</h3>
            {#if job.current}
              <span class="rounded-full border border-teal-soft bg-teal-soft px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-teal">
                current
              </span>
            {/if}
          </div>
          <p class="mt-1 text-sm text-teal/90">{job.company}</p>
          <p class="section-id mt-1">{job.period} &middot; {job.location}</p>

          <ul class="mt-4 space-y-2.5">
            {#each job.bullets as bullet}
              <li class="flex gap-2.5 text-[0.93rem] leading-relaxed text-muted-2">
                <span class="mt-2 h-1 w-1 flex-none rounded-full bg-muted-2"></span>
                <span>{bullet}</span>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
