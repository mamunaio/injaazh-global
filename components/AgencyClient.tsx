"use client";

import type { MouseEvent } from "react";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Code2, Compass, PenTool, Search } from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import styles from "./AgencyClient.module.css";

const disciplines = [
  { title: "Strategy", icon: Compass, href: "/services/strategy", description: "Research, priorities, and a delivery roadmap tied to your business goals." },
  { title: "Design", icon: PenTool, href: "/services/ui-ux-design", description: "Brand identity, interfaces, and design systems built around the people using them." },
  { title: "Engineering", icon: Code2, href: "/services/web-dev", description: "Web platforms, commerce, and applications your team can maintain and extend." },
  { title: "Growth", icon: Search, href: "/services/seo", description: "Technical SEO and measurement to guide improvements after launch." },
];

const work = [
  {
    title: "INJAAZH OS",
    href: "/work/injaazh-os",
    category: "Business operations app",
    image: "/assets/injaazh-os-featured.png",
    description: "We built our own workspace for managing leads, projects, and financial reporting.",
  },
  {
    title: "AKA Moving",
    href: "/work/aka-moving",
    category: "Bilingual service platform",
    image: "/assets/aka-moving.png",
    description: "A bilingual website and booking experience for a moving company serving English- and French-speaking customers.",
  },
];

const process = [
  { title: "Agree on the brief", description: "Review your audience, goals, and constraints. Set priorities and agree on what the project needs to deliver." },
  { title: "Review the work as it takes shape", description: "Design and engineering work in milestones. You review prototypes and working releases while there is still room to change direction." },
  { title: "Launch and hand over", description: "Test key journeys, document the setup, and hand over the tools your team needs. Use post-launch data to prioritize follow-up work." },
];

export default function AgencyClient() {
  const { openModal } = useProjectModal();

  function scrollToWork(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const workSection = document.getElementById("selected-work");
    const workHeading = document.getElementById("agency-work");
    if (!workSection || !workHeading) return;

    event.preventDefault();
    if (window.location.hash !== event.currentTarget.hash) {
      window.history.pushState(null, "", event.currentTarget.hash);
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    workSection.scrollIntoView({ block: "start", behavior: reduceMotion ? "instant" : "smooth" });
    workHeading.focus({ preventScroll: true });
  }

  return (
    <main className={styles.page}>
      <div>
        <section className={styles.hero} aria-labelledby="agency-title">
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>Injaazh Global · Digital agency</p>
              <h1 id="agency-title" className={styles.heroTitle}>From strategy <em>to launch.</em></h1>
              <p className={styles.heroDescription}>Strategy, design, and engineering for teams building websites, commerce platforms, and business applications.</p>
              <div className={styles.actions}>
                <ServiceAuditCta onClick={() => openModal()}>Start a project</ServiceAuditCta>
                <a href="#selected-work" onClick={scrollToWork} className={styles.heroLink}>Explore our work <ArrowDown aria-hidden="true" /></a>
              </div>
            </div>

            <Link href="/work/themesjet" className={styles.heroProject}>
              <span className={styles.heroProjectLabel}><span>Themes Jet</span><ArrowUpRight aria-hidden="true" /></span>
              <div className={styles.desktopFrame}>
                <div className={styles.browserBar} aria-hidden="true"><i /><i /><i /></div>
                <div className={styles.desktopImage}>
                  <Image src="/assets/themesjet_1.png" alt="Themes Jet marketplace on desktop" fill sizes="(max-width: 1023px) 90vw, 52vw" preload />
                </div>
              </div>
              <div className={styles.phoneFrame}>
                <Image src="/assets/themesjet_phone_view.png" alt="Themes Jet marketplace on a mobile screen" fill sizes="(max-width: 767px) 25vw, 220px" />
              </div>
              <span className={styles.heroCaption}>Digital marketplace · Web development</span>
            </Link>
          </div>
        </section>

        <section id="selected-work" className={`${styles.section} ${styles.workSection}`} aria-labelledby="agency-work">
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <h2 id="agency-work" tabIndex={-1} className={styles.display}>Selected <em>work.</em></h2>
              <Link href="/work" className={styles.textLink}>View all projects <ArrowUpRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.workList}>
              {work.map((project) => (
                <CardSpotlight key={project.href} className={styles.projectCard}>
                  <Link href={project.href} className={styles.caseStudy}>
                    <div className={styles.caseImage}>
                      <Image src={project.image} alt={`${project.title} interface preview`} fill sizes="(max-width: 767px) 100vw, 62vw" />
                    </div>
                    <div className={styles.caseDetails}>
                      <p className={styles.kicker}>{project.category}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <span className={styles.caseAction}>View case study <ArrowUpRight aria-hidden="true" /></span>
                    </div>
                  </Link>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.disciplinesSection}`} aria-labelledby="agency-services">
          <div className={`${styles.container} ${styles.split}`}>
            <div>
              <h2 id="agency-services" className={styles.display}>What we <em>do.</em></h2>
              <Link href="/services" className={styles.textLink}>All services <ArrowUpRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.disciplines}>
              {disciplines.map(({ title, icon: Icon, href, description }) => (
                <Link key={title} href={href}>
                  <Icon aria-hidden="true" className={styles.disciplineIcon} />
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <ArrowUpRight aria-hidden="true" className={styles.rowArrow} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.processSection}`} aria-labelledby="agency-process">
          <div className={`${styles.container} ${styles.split}`}>
            <h2 id="agency-process" className={styles.display}>How we <em>work.</em></h2>
            <ol className={styles.process}>
              {process.map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.teamSection}`} aria-labelledby="agency-team">
          <div className={`${styles.container} ${styles.team}`}>
            <CardSpotlight className={styles.portrait}>
              <Image src="/assets/mamun-hossain-agency-headshot.webp" alt="Md Mamun Hossain" fill sizes="(max-width: 767px) 100vw, 45vw" />
            </CardSpotlight>
            <div className={styles.teamCopy}>
              <p className={styles.kicker}>Leadership</p>
              <h2 id="agency-team" className={styles.display}>Md Mamun <em>Hossain</em></h2>
              <p className={styles.role}>Founder &amp; Chief Architect</p>
              <p>Injaazh brings strategy, design, and engineering together so the people shaping your roadmap can work directly with the people building it.</p>
              <Link href="/team" className={styles.textLink}>Meet the team <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="agency-contact">
          <div className={`${styles.container} ${styles.contactInner}`}>
            <div>
              <h2 id="agency-contact" className={styles.display}>What are you <em>building next?</em></h2>
              <p>Tell us what you’re working on, what needs to change, and when you’d like to start.</p>
            </div>
            <ServiceAuditCta onClick={() => openModal()}>Start a project</ServiceAuditCta>
          </div>
        </section>
      </div>
    </main>
  );
}
