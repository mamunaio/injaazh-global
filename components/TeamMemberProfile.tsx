import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/teamData";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { MemberLinks } from "./TeamClient";
import styles from "./TeamClient.module.css";

export default function TeamMemberProfile({ member, image, bio }: { member: TeamMember; image: string; bio: string }) {
  const nameParts = member.name.split(" ");
  const surname = nameParts.pop();
  const hasExperience = Boolean(member.experience?.length);
  return (
    <main className={styles.page}>
      <div>
        <section className={`${styles.hero} ${styles.profileHero}`} aria-labelledby="profile-name">
          <div className={styles.wrap}>
            <Link href="/team" className={`${styles.profileLink} ${styles.backLink}`}><ArrowLeft aria-hidden="true" /> Back to team</Link>
            <CardSpotlight color={member.color} className={`${styles.memberPanel} ${styles.profilePortrait}`}>
              <div className={styles.portrait}>
                <Image src={image} alt={member.name} fill preload sizes="(max-width: 767px) 100vw, 46vw" className={styles.photo} />
              </div>
              <div className={styles.memberDetails}>
                <p className={styles.role}>{member.role}</p>
                <h1 id="profile-name" className={styles.display}>{nameParts.join(" ")}{" "}<em>{surname}</em></h1>
                <p className={styles.body}>{bio}</p>
                <MemberLinks member={member} showProfile={false} />
              </div>
            </CardSpotlight>
          </div>
        </section>

        <section className={styles.profileSection} aria-labelledby="profile-focus">
          <div className={`${styles.wrap} ${styles.profileSplit}`}>
            <div>
              <h2 id="profile-focus" className={styles.display}>Areas of <em>focus.</em></h2>
              {member.slug === "md-mamun-hossain" ? (
                <p className={`${styles.body} ${styles.profileIntro}`}>Technical planning for websites, commerce platforms, and the systems teams use to measure their work.</p>
              ) : member.extendedBio?.map((paragraph) => (
                <p key={paragraph} className={`${styles.body} ${styles.profileIntro}`}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.expertiseGrid}>
              {member.expertise?.map((area) => (
                <CardSpotlight key={area} color={member.color} className={styles.profileCard}>
                  <h3>{area}</h3>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </section>

        {hasExperience && (
          <section className={`${styles.profileSection} ${styles.profileTint}`} aria-labelledby="profile-experience">
            <div className={`${styles.wrap} ${styles.profileSplit}`}>
              <h2 id="profile-experience" className={styles.display}>Professional <em>experience.</em></h2>
              <div className={styles.experienceList}>
                {member.experience?.map((entry) => (
                  <CardSpotlight key={entry.company} color={member.color} className={styles.profileCard}>
                    <p className={styles.eyebrow}>{entry.duration}</p>
                    <h3>{entry.role}</h3>
                    <p className={styles.body}>{entry.company}</p>
                  </CardSpotlight>
                ))}
              </div>
            </div>
          </section>
        )}

        {member.education?.length ? (
          <section className={styles.profileSection} aria-labelledby="profile-education">
            <div className={`${styles.wrap} ${styles.profileSplit}`}>
              <h2 id="profile-education" className={styles.display}>Education.</h2>
              <div className={styles.experienceList}>
                {member.education.map((entry) => (
                  <CardSpotlight key={entry.degree} color={member.color} className={styles.profileCard}>
                    <p className={styles.eyebrow}>{entry.year}</p>
                    <h3>{entry.degree}</h3>
                    <p className={styles.body}>{entry.institution}</p>
                  </CardSpotlight>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className={styles.careers} aria-labelledby="profile-contact">
          <div className={`${styles.wrap} ${styles.cta}`}>
            <div>
              <h2 id="profile-contact" className={styles.display}>Have a project <em>in mind?</em></h2>
              <Link href="/work" className={`${styles.profileLink} ${styles.backLink}`}>Explore our work <ArrowUpRight aria-hidden="true" /></Link>
            </div>
            <ServiceAuditCta href="/contact">Start a conversation</ServiceAuditCta>
          </div>
        </section>
      </div>
    </main>
  );
}
