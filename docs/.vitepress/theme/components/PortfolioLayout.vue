<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ variant: 'a' | 'b' }>()
const projects = [
  { id: '01', title: 'Iced-T', category: 'Brand design · T-shirt storefront', status: 'Implemented demo', description: 'A restrained storefront for a classic white tee. Audience, typography, and voluntary interactions support a confident brand.', role: 'I guided the AI by choosing archetypes and themes and narrowing the project requirements. The record also documents my audience and visual-direction choices.', href: '/portfolio/tshirt', website: 'https://jovandon9.github.io/is117-brand-studio/shop-a.html', websiteLabel: 'Open Iced-T store demo', code: 'https://github.com/Jovandon9/is117-brand-studio', detail: 'Read T-shirt case study' },
  { id: '02', title: 'Campus Marketplace', category: 'Group project · NJIT marketplace research', status: 'Research published · Product in progress', description: 'A shared research and decision record for a proposed campus marketplace. The documentation is published; the marketplace workflow is not implemented in the inspected repository.', role: 'I researched pickup coordination, revised decision D3 and the hypothetical buyer persona P1, and committed the documentation under Jovandon9. Pickup/status implementation and QA remain planned.', href: '/portfolio/group', website: 'https://vvm3-it.github.io/campus-marketplace/demo-a.html', websiteLabel: 'Open marketplace demo', code: 'https://github.com/vvm3-IT/campus-marketplace', detail: 'Read group case study' }
]
</script>

<template>
  <div class="portfolio-layout" :class="`portfolio-${variant}`">
    <header class="portfolio-intro">
      <div class="portfolio-identity">
        <div>
      <p class="portfolio-kicker">JOVAN FERNANDEZ / SELECTED COURSE WORK · LAYOUT {{ variant.toUpperCase() }}</p>
      <h1>Jovan Fernandez.<br>Aspiring civil engineer.</h1>
      <p class="portfolio-lead">I’m an IT student working toward a career in civil engineering, with an interest in making AI more useful for engineering work.</p>
        </div>
        <img class="portfolio-portrait" :src="withBase('/jovan-fernandez.jpg')" alt="Jovan Fernandez wearing a suit and glasses" width="900" height="1200" fetchpriority="high" />
      </div>
      <section class="portfolio-motivation" aria-labelledby="motivation-title">
        <h2 id="motivation-title">Why civil engineering</h2>
        <p>I want to help design, build, and maintain the infrastructure that everyday life depends on. I’m especially interested in creating challenging, realistic engineering tasks for AI to attempt—then studying its mistakes and using those findings to guide improvement. My goal is to make AI a more dependable tool for tedious engineering work.</p>
        <p class="portfolio-direction">That is the direction I want to grow toward. The projects below show my current IT coursework and documented contributions.</p>
      </section>
      <nav aria-label="Portfolio shortcuts" class="portfolio-actions">
        <a href="#projects">Explore projects</a>
        <a :href="withBase('/portfolio/resume')">Résumé draft</a>
        <a :href="withBase('/build-ab#improve')">Improve record & review</a>
      </nav>
    </header>
    <div class="portfolio-body">
      <aside class="portfolio-profile" aria-label="Profile and code">
        <p class="portfolio-kicker">PROFILE / SOURCE</p>
        <h2>Profile & repositories</h2>
        <p>Project evidence, documented decisions, and an honest account of AI assistance.</p>
        <a href="https://github.com/Jovandon9">GitHub profile ↗</a>
        <a href="https://www.linkedin.com/in/jovan-fernandez-67246a300/">LinkedIn profile ↗</a>
        <a href="https://github.com/Jovandon9/IS117007-portfolio">Portfolio repository ↗</a>
        <a href="https://github.com/Jovandon9/is117-brand-studio">T-shirt repository</a>
        <a href="https://github.com/vvm3-IT/campus-marketplace">Group repository</a>
        <a :href="withBase('/portfolio/resume')">Open résumé draft</a>
      </aside>
      <section id="projects" class="portfolio-projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Selected projects</h2>
        <div class="portfolio-cards">
          <article v-for="project in projects" :key="project.id" class="portfolio-card">
            <div class="portfolio-cover" :class="`cover-${project.id}`" aria-hidden="true"><span>{{ project.id }}</span><strong>{{ project.title }}</strong></div>
            <div class="portfolio-card-content">
              <p class="portfolio-kicker">{{ project.category }}</p>
              <h3>{{ project.title }}</h3><span class="portfolio-status">{{ project.status }}</span>
              <p>{{ project.description }}</p>
              <h4>My part · documented so far</h4><p>{{ project.role }}</p>
              <a class="project-website" :href="project.website" :aria-label="project.websiteLabel">{{ project.websiteLabel }} ↗</a>
              <a :href="withBase(project.href)">{{ project.detail }} →</a>
              <a :href="project.code">Open project code ↗</a>
            </div>
          </article>
        </div>
      </section>
    </div>
    <footer class="portfolio-note">AI helped draft and implement this presentation. Jovan supplied his contribution statement and résumé. Group product work and classmate review remain in progress. <a :href="withBase('/build-ab#authorship-and-status')">See authorship and status.</a></footer>
  </div>
</template>

<style scoped>
.portfolio-layout {
  --ink: #f6f2f3;
  --muted: #c6bec2;
  --line: #40313a;
  --accent: #ff8c95;
  color: var(--ink);
  background: radial-gradient(ellipse at 90% 0%, #6e152637, transparent 45%), #0e0e11;
  padding: 56px max(24px, calc((100% - 1180px)/2));
}
.portfolio-intro { padding: 24px 0 48px; border-bottom: 1px solid var(--line); }
.portfolio-identity { display: grid; grid-template-columns: minmax(0,1fr) 270px; align-items: center; gap: 48px; }
.portfolio-portrait { display: block; width: 270px; height: auto; border-radius: 16px; border: 1px solid #8b3b49; box-shadow: 14px 14px 0 #491724, 0 24px 64px #0008; }
.portfolio-kicker { color: var(--accent); font-size: 11px; font-weight: 750; letter-spacing: .14em; text-transform: uppercase; line-height: 1.8; }
.portfolio-intro h1 { font-size: clamp(40px,5.5vw,72px); font-weight: 650; line-height: 1.08; letter-spacing: -.045em; margin: 22px 0; }
.portfolio-lead { font-size: 18px; line-height: 1.75; max-width: 610px; color: var(--muted); }
.portfolio-motivation { max-width: 76ch; margin-top: 44px; padding: 0 0 0 24px; border-left: 3px solid #b9233a; }
.portfolio-motivation h2 { font-size: 22px; font-weight: 650; line-height: 1.3; margin: 0 0 12px; }
.portfolio-motivation p { font-size: 16px; line-height: 1.8; margin: 12px 0; color: var(--muted); }
.portfolio-direction { font-size: 14px !important; }
.portfolio-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.portfolio-actions a { padding: 12px 18px; border: 1px solid #71505c; border-radius: 7px; text-decoration: none !important; }
.portfolio-actions a:first-child { background: #b9233a; border-color: #d94358; color: white; }
.portfolio-actions a:hover { background: #3c1e2a; border-color: var(--accent); }
.portfolio-actions a:first-child:hover { background: #ca2942; }
.portfolio-body { display: grid; grid-template-columns: 220px minmax(0,1fr); gap: 48px; padding-top: 48px; }
.portfolio-profile { border-top: 2px solid #b9233a; padding-top: 20px; }
.portfolio-profile h2 { font-size: 25px; font-weight: 650; margin: 16px 0; line-height: 1.25; }
.portfolio-profile p { line-height: 1.75; color: var(--muted); }
.portfolio-profile a { display: block; margin: 20px 0; font-size: 14px; }
.portfolio-projects>h2 { font-size: 28px; font-weight: 650; letter-spacing: -.03em; margin-bottom: 24px; }
.portfolio-cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 24px; }
.portfolio-card { background: #17151a; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; transition: border-color .2s, box-shadow .2s; }
.portfolio-card:hover { border-color: #a43e52; box-shadow: 0 12px 32px #0005; }
.portfolio-cover { min-height: 175px; padding: 26px; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(135deg,#721d30,#2b141e); border-bottom: 1px solid var(--line); }
.portfolio-cover span { font-family: var(--vp-font-family-mono); font-size: 13px; color: #ffb3ba; }
.portfolio-cover strong { font-size: 32px; letter-spacing: -.04em; line-height: 1.2; }
.cover-01 strong { letter-spacing: .08em; text-transform: uppercase; border-bottom: 3px solid #ff8c95; width: max-content; }
.cover-02 { background: linear-gradient(135deg,#302029,#15141a); }
.portfolio-card-content { padding: 26px; }
.portfolio-card h3 { font-size: 25px; font-weight: 650; margin: 12px 0; line-height: 1.25; }
.portfolio-status { display: inline-block; font-size: 11px; line-height: 1.6; background: #321b25; border: 1px solid #65404d; color: #ffd3da; border-radius: 6px; padding: 5px 10px; }
.portfolio-card p { line-height: 1.8; margin: 16px 0; color: var(--muted); }
.portfolio-card .portfolio-kicker { color: var(--accent); }
.portfolio-card h4 { font-weight: 700; font-size: 14px; }
.portfolio-card a.project-website { display: inline-block; padding: 10px 16px; border: 1px solid #d94358; border-radius: 6px; background: #b9233a; color: #fff; text-decoration: none; }
.portfolio-card a.project-website:hover { background: #ca2942; border-color: #ff8c95; }
.portfolio-card a { display: block; margin-top: 16px; }
.portfolio-layout a { color: var(--accent); font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
.portfolio-layout a:hover { color: #ffd3da; }
.portfolio-layout a:focus-visible { outline: 2px solid #ff8c95; outline-offset: 5px; }
.portfolio-note { border-top: 1px solid var(--line); margin-top: 48px; padding-top: 24px; font-size: 13px; line-height: 1.8; color: var(--muted); }
.portfolio-b .portfolio-intro h1 { font-family: Georgia,serif; font-weight: 400; }
.portfolio-b .portfolio-body { grid-template-columns: minmax(0,1fr) 230px; }
.portfolio-b .portfolio-profile { grid-column: 2; grid-row: 1; }
.portfolio-b .portfolio-projects { grid-column: 1; grid-row: 1; }
.portfolio-b .portfolio-cards { grid-template-columns: 1fr; }
.portfolio-b .portfolio-card { display: grid; grid-template-columns: 30% minmax(0,1fr); }
.portfolio-b .portfolio-cover { border-bottom: 0; border-right: 1px solid var(--line); }
.portfolio-b .portfolio-cover strong { font-family: Georgia,serif; font-size: 28px; overflow-wrap: anywhere; max-width: 100%; }
@media(max-width:850px) {
  .portfolio-body,.portfolio-b .portfolio-body { grid-template-columns: 1fr; gap: 32px; }
  .portfolio-profile,.portfolio-b .portfolio-profile { grid-column: 1; grid-row: 2; }
  .portfolio-projects,.portfolio-b .portfolio-projects { grid-column: 1; grid-row: 1; }
  .portfolio-identity { grid-template-columns: minmax(0,1fr) 210px; gap: 28px; }
  .portfolio-portrait { width: 210px; }
}
@media(max-width:700px) {
  .portfolio-identity { grid-template-columns: 1fr; gap: 30px; }
  .portfolio-portrait { grid-row: 1; width: 165px; }
}
@media(max-width:580px) {
  .portfolio-layout { padding: 28px 20px; }
  .portfolio-cards,.portfolio-b .portfolio-card { grid-template-columns: 1fr; }
  .portfolio-cover { min-height: 135px; }
  .portfolio-b .portfolio-cover { border-right: 0; border-bottom: 1px solid var(--line); }
  .portfolio-intro { padding-top: 0; }
  .portfolio-actions { flex-direction: column; align-items: flex-start; }
  .portfolio-motivation { padding-left: 18px; }
}
@media(prefers-reduced-motion:reduce) { .portfolio-card { transition: none; } }
</style>
