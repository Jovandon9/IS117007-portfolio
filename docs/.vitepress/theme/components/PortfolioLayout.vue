<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ variant: 'a' | 'b' }>()
const projects = [
  { id: '01', title: 'Iced-T', category: 'Brand design · T-shirt storefront', status: 'Implemented demo', description: 'A restrained storefront for a classic white tee. Audience, typography, and voluntary interactions support a confident brand.', role: 'I guided the AI by choosing archetypes and themes and narrowing the project requirements. The record also documents my audience and visual-direction choices.', href: '/portfolio/tshirt', code: 'https://github.com/Jovandon9/is117-brand-studio', detail: 'Read T-shirt case study' },
  { id: '02', title: 'Campus Marketplace', category: 'Group project · NJIT marketplace research', status: 'Research published · Product in progress', description: 'A shared research and decision record for a proposed campus marketplace. The documentation is published; the marketplace workflow is not implemented in the inspected repository.', role: 'I researched pickup coordination, revised decision D3 and the hypothetical buyer persona P1, and committed the documentation under Jovandon9. Pickup/status implementation and QA remain planned.', href: '/portfolio/group', code: 'https://github.com/vvm3-IT/campus-marketplace', detail: 'Read group case study' }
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
.portfolio-identity{display:grid;grid-template-columns:minmax(0,1fr) 240px;align-items:center;gap:32px}.portfolio-portrait{display:block;width:240px;height:auto;border-radius:12px;border:1px solid #b8c6be;box-shadow:0 10px 28px #18313918}
@media(max-width:700px){.portfolio-identity{grid-template-columns:1fr;gap:20px}.portfolio-portrait{grid-row:1;width:150px}}
.portfolio-layout{--ink:#183139;--paper:#f5f4ef;--accent:#17604f;background:var(--paper);color:var(--ink);padding:54px max(24px,calc((100% - 1180px)/2));font-family:var(--vp-font-family-base)}
.portfolio-motivation{max-width:68ch;margin-top:28px}.portfolio-motivation h2{font-size:22px;font-weight:650;line-height:1.3;margin:0 0 12px}.portfolio-motivation p{font-size:16px;line-height:1.75;margin:12px 0}.portfolio-direction{color:var(--ink)}
.portfolio-kicker{font-size:11px;font-weight:750;letter-spacing:.12em;text-transform:uppercase}.portfolio-intro{padding:24px 0 48px;border-bottom:1px solid #b8c6be}.portfolio-intro h1{font-size:clamp(42px,6vw,76px);font-weight:650;line-height:1.06;letter-spacing:-.045em;margin:22px 0}.portfolio-lead{font-size:18px;line-height:1.7;max-width:610px}.portfolio-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.portfolio-actions a{padding:12px 18px;border:1px solid var(--ink);border-radius:4px}.portfolio-actions a:first-child{background:var(--ink);color:white}.portfolio-body{display:grid;grid-template-columns:220px 1fr;gap:50px;padding-top:44px}.portfolio-profile h2{font-size:26px;font-weight:650;margin:16px 0}.portfolio-profile p{line-height:1.7}.portfolio-profile a{display:block;margin:18px 0}.portfolio-pending{font-size:14px}.portfolio-projects>h2{font-size:24px;font-weight:650;margin-bottom:22px}.portfolio-cards{display:grid;grid-template-columns:1fr 1fr;gap:22px}.portfolio-card{background:#fff;border:1px solid #ccd4cd;border-radius:8px;overflow:hidden}.portfolio-cover{min-height:165px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;background:#e0e8e0}.portfolio-cover span{font-size:13px}.portfolio-cover strong{font-size:32px;letter-spacing:-.04em;line-height:1.1}.cover-01 strong{letter-spacing:.08em;text-transform:uppercase;border-bottom:3px solid #27649a;width:max-content}.cover-02{background:#1b4147;color:#f3f5ec}.portfolio-card-content{padding:24px}.portfolio-card h3{font-size:25px;font-weight:650;margin:12px 0}.portfolio-status{display:inline-block;font-size:12px;background:#e8eee5;border-radius:20px;padding:3px 10px}.portfolio-card p{line-height:1.7;margin:16px 0}.portfolio-card h4{font-weight:700;font-size:14px}.portfolio-card a{display:block;margin-top:16px}.portfolio-layout a{font-weight:600;text-decoration:underline;text-underline-offset:4px}.portfolio-layout a:focus-visible{outline:3px solid #c65a14;outline-offset:5px}.portfolio-note{border-top:1px solid #b8c6be;margin-top:48px;padding-top:24px;font-size:13px;line-height:1.7}.portfolio-b{--paper:#f7efe5;--ink:#362b36;--accent:#a7462c}.portfolio-b .portfolio-intro{max-width:850px}.portfolio-b .portfolio-intro h1{font-family:Georgia,serif;font-weight:400}.portfolio-b .portfolio-body{grid-template-columns:1fr 250px}.portfolio-b .portfolio-profile{grid-column:2;grid-row:1}.portfolio-b .portfolio-projects{grid-column:1;grid-row:1}.portfolio-b .portfolio-cards{grid-template-columns:1fr}.portfolio-b .portfolio-card{display:grid;grid-template-columns:30% 1fr;border-radius:0}.portfolio-b .portfolio-cover{background:#e6c7b2}.portfolio-b .cover-02{background:#5b4657}.portfolio-b .portfolio-cover strong{font-family:Georgia,serif;font-size:27px;overflow-wrap:anywhere;max-width:100%}.portfolio-b .portfolio-status{background:#f1e3d6}
@media(max-width:850px){.portfolio-body,.portfolio-b .portfolio-body{grid-template-columns:1fr;gap:32px}.portfolio-profile,.portfolio-b .portfolio-profile{grid-column:1;grid-row:2}.portfolio-projects,.portfolio-b .portfolio-projects{grid-column:1;grid-row:1}}
@media(max-width:580px){.portfolio-layout{padding:28px 20px}.portfolio-cards{grid-template-columns:1fr}.portfolio-b .portfolio-card{grid-template-columns:1fr}.portfolio-cover{min-height:130px}.portfolio-intro{padding-top:0}.portfolio-actions{flex-direction:column;align-items:flex-start}}
</style>
