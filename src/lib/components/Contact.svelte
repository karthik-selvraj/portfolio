<script lang="ts">
  import { profile } from '../data';
  import { reveal } from '../actions/reveal';
</script>

<section id="contact" class="border-t border-border-soft px-6 py-20 md:py-28">
  <div class="mx-auto max-w-6xl">
    <div use:reveal class="mb-3 flex items-baseline gap-3">
      <span class="section-id">06</span>
      <h2 class="font-display text-2xl font-semibold text-text md:text-3xl">Contact</h2>
    </div>

    <div use:reveal={80} class="mt-8 rounded-xl border border-border-soft bg-surface/60 p-8 md:p-12">
      <p class="font-display max-w-xl text-2xl font-semibold leading-snug text-text md:text-3xl">
        Building a dashboard, an AI agent, or just want to talk shop —
        <span class="text-teal">reach out.</span>
      </p>

      <div class="mt-8 grid gap-3 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          class="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3.5 text-sm text-text transition-colors hover:border-teal hover:text-teal"
        >
          <span class="font-mono text-xs text-muted-2">email</span>
          <span>{profile.email}</span>
        </a>
        <a
          href={`tel:${profile.phone.replace(/\s/g, '')}`}
          class="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3.5 text-sm text-text transition-colors hover:border-teal hover:text-teal"
        >
          <span class="font-mono text-xs text-muted-2">phone</span>
          <span>{profile.phone}</span>
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          class="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3.5 text-sm text-text transition-colors hover:border-teal hover:text-teal"
        >
          <span class="font-mono text-xs text-muted-2">linkedin</span>
          <span>{profile.linkedinDisplay}</span>
        </a>
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          class="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3.5 text-sm text-text transition-colors hover:border-teal hover:text-teal"
        >
          <span class="font-mono text-xs text-muted-2">github</span>
          <span>{profile.githubDisplay}</span>
        </a>
      </div>
    </div>

    <footer class="mt-14 flex flex-col items-center gap-2 text-center">
      <p class="font-mono text-xs text-muted-2">{profile.location}</p>
      <p class="font-mono text-xs text-muted-2">&copy; {new Date().getFullYear()} {profile.name}</p>
    </footer>
  </div>
</section>
