import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code, Globe, Mail } from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { teamMembers, type TeamMember } from "@/lib/teamData";
import styles from "./TeamClient.module.css";

const socialLabels = {
  linkedin: "LinkedIn",
  twitter: "X",
  github: "GitHub",
  website: "Website",
  email: "Email",
};

const socialIcons: Partial<Record<keyof typeof socialLabels, typeof Globe>> = { github: Code, website: Globe, email: Mail };

export function MemberLinks({ member, showProfile = true }: { member: TeamMember; showProfile?: boolean }) {
  const links = (Object.keys(socialLabels) as (keyof typeof socialLabels)[])
    .flatMap((platform) => {
      const href = member.socials?.[platform];
      return href ? [{ platform, href }] : [];
    });

  return (
    <div className={styles.memberLinks}>
      {showProfile && (
        <Link href={`/team/${member.slug}`} className={styles.profileLink}>
          View profile <ArrowUpRight aria-hidden="true" />
        </Link>
      )}
      {links.length > 0 && (
        <div className={styles.socials} role="group" aria-label={`${member.name} links`}>
          {links.map(({ platform, href }) => {
            const Icon = socialIcons[platform];
            return (
              <a
                key={platform}
                href={href}
                aria-label={platform === "email" ? `Email ${member.name}` : `${member.name} · ${socialLabels[platform]}`}
                target={platform === "email" ? undefined : "_blank"}
                rel={platform === "email" ? undefined : "noopener noreferrer"}
              >
                {Icon ? <Icon aria-hidden="true" /> : <span aria-hidden="true">{platform === "linkedin" ? "in" : "X"}</span>}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TeamClient() {
  return (
    <main className={styles.page}>
      <div>
        <section className={styles.hero} aria-labelledby="team-title">
          <div className={`${styles.wrap} ${styles.heroInner}`}>
            <div>
              <p className={styles.eyebrow}>Injaazh Global · Team</p>
              <h1 id="team-title" className={styles.title}>The people <em>behind</em> <span className={styles.outline}>Injaazh.</span></h1>
            </div>
            <p className={styles.intro}>Meet the people who plan, design, build, and support Injaazh’s digital projects.</p>
          </div>
        </section>

        <div className={styles.wrap}>
          <nav className={styles.directory} aria-label="Jump to a team member">
            {teamMembers.map((member) => (
              <a key={member.id} href={`#${member.slug}`}>{member.name}</a>
            ))}
          </nav>

          {teamMembers.map((member, index) => {
            const isFounder = member.slug === "md-mamun-hossain";
            const image = isFounder ? "/assets/mamun-hossain-agency-headshot.webp" : member.image;
            const description = isFounder
              ? "Mamun leads Injaazh’s technical direction and works across digital strategy, web architecture, and technical SEO."
              : member.bio;

            return (
              <section key={member.id} id={member.slug} className={styles.memberSection} aria-labelledby={`name-${member.slug}`}>
                <CardSpotlight color={member.color} className={`${styles.memberPanel} ${index % 2 ? styles.reverse : ""}`} style={{ "--member-accent": member.color } as CSSProperties}>
                  <Link href={`/team/${member.slug}`} tabIndex={-1} className={styles.portrait} aria-label={`View ${member.name}’s profile`}>
                    <Image src={image} alt="" fill preload={index === 0} sizes="(max-width: 767px) 100vw, 50vw" className={styles.photo} />
                    <span className={styles.portraitAction}><ArrowUpRight aria-hidden="true" /></span>
                  </Link>
                  <div className={styles.memberDetails}>
                    <p className={styles.role}>{member.role}</p>
                    <h2 id={`name-${member.slug}`} className={styles.display}>{member.name}</h2>
                    <p className={styles.body}>{description}</p>
                    {member.expertise && (
                      <ul className={styles.expertise} aria-label="Focus areas">
                        {member.expertise.slice(0, 3).map((area) => <li key={area}>{area}</li>)}
                      </ul>
                    )}
                    <MemberLinks member={member} />
                  </div>
                </CardSpotlight>
              </section>
            );
          })}
        </div>

        <section className={styles.careers} aria-labelledby="team-careers">
          <div className={`${styles.wrap} ${styles.cta}`}>
            <div>
              <h2 id="team-careers" className={styles.display}>Work with <em>us.</em></h2>
              <p className={styles.body}>Explore career opportunities at Injaazh.</p>
            </div>
            <ServiceAuditCta href="/careers">Explore careers</ServiceAuditCta>
          </div>
        </section>
      </div>
    </main>
  );
}
