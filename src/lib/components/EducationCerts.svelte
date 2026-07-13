<script lang="ts">
  import { education, certifications, languages } from '../data';
  import { reveal } from '../actions/reveal';
</script>

<section id="education" class="border-t border-border-soft px-6 py-20 md:py-28">
  <div class="mx-auto max-w-6xl">
    <div use:reveal class="mb-12 flex items-baseline gap-3">
      <span class="section-id">05</span>
      <h2 class="font-display text-2xl font-semibold text-text md:text-3xl">Education &amp; Certifications</h2>
    </div>

    <div class="grid gap-10 md:grid-cols-2 md:gap-14">
      <div use:reveal>
        <h3 class="eyebrow mb-5">Education</h3>
        <div class="space-y-6">
          {#each education as item}
            <div>
              <p class="font-medium text-text">{item.degree}</p>
              <p class="mt-1 text-sm text-teal/90">{item.school}</p>
              <p class="section-id mt-1">{item.period}</p>
            </div>
          {/each}
        </div>

        <h3 class="eyebrow mb-4 mt-10">Languages</h3>
        <div class="flex flex-wrap gap-2">
          {#each languages as lang}
            <span class="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[0.78rem] text-muted">
              {lang}
            </span>
          {/each}
        </div>
      </div>

      <div use:reveal={100}>
        <h3 class="eyebrow mb-5">Certifications</h3>
        <div class="space-y-3">
          {#each certifications as cert}
            <div class="flex items-start justify-between gap-4 rounded-lg border border-border-soft bg-surface/60 px-4 py-3">
              <div>
                <p class="text-sm font-medium text-text">{cert.name}</p>
                <p class="mt-1 text-xs text-muted-2">{cert.issuer}</p>
              </div>
              <span class="font-mono text-xs text-muted-2 flex-none">{cert.year}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
