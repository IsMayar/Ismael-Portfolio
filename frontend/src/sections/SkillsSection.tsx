import { useEffect, useMemo, useState } from "react";
import { Code2, Database, Server, Smartphone, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Skeleton } from "../components/ui/skeleton";
import { getCmsIcon } from "../lib/icons";
import { fadeUp, staggerContainer } from "../lib/motion";
import { getPublicSkills } from "../services/cms";
import type { CmsSkill } from "../types/cms";

const categoryDescriptions: Record<string, string> = {
  Frontend: "Interfaces, component systems, responsive layouts, and interactive application workflows.",
  Backend: "Java services, Spring Boot APIs, validation, business logic, and secure integration layers.",
  Database: "PostgreSQL schema design, persistence, relational modeling, and query-friendly data structures.",
  Mobile: "React Native application flows connected to backend APIs.",
  "DevOps/Tools": "Delivery tools and API practices that keep development practical and maintainable.",
  "DevOps / Tools": "Delivery tools and API practices that keep development practical and maintainable.",
};

const categoryOrder = ["Frontend", "Backend", "Database", "Mobile", "DevOps/Tools", "DevOps / Tools"];
const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Database,
  Mobile: Smartphone,
  "DevOps/Tools": Wrench,
  "DevOps / Tools": Wrench,
};

export function SkillsSection() {
  const [skills, setSkills] = useState<CmsSkill[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getPublicSkills()
      .then((loadedSkills) => {
        if (isMounted) {
          setSkills(loadedSkills);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const groupedSkills = useMemo(() => {
    return skills.reduce<Record<string, CmsSkill[]>>((groups, skill) => {
      groups[skill.category] = [...(groups[skill.category] ?? []), skill];
      return groups;
    }, {});
  }, [skills]);

  const skillCategories = Object.entries(groupedSkills);
  skillCategories.sort(([categoryA], [categoryB]) => {
    const indexA = categoryOrder.indexOf(categoryA);
    const indexB = categoryOrder.indexOf(categoryB);
    return (indexA < 0 ? categoryOrder.length : indexA) - (indexB < 0 ? categoryOrder.length : indexB);
  });

  return (
    <section id="skills" className="section-pad">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">The tools I use to turn product ideas into dependable software.</h2>
          <p className="section-copy">
            A practical full-stack toolkit spanning interfaces, business logic, data, mobile experiences, and delivery.
          </p>
        </FadeIn>

        {isLoading ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-label="Loading skills">
            {[0, 1, 2, 3, 4].map((item) => (
              <div key={item} className="rounded-lg border border-border bg-card p-6">
                <Skeleton className="h-11 w-11" />
                <Skeleton className="mt-5 h-6 w-28" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-4/5" />
                <div className="mt-6 grid gap-3">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : null}
        {!isLoading && skillCategories.length === 0 ? (
          <p className="mt-10 rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Skills will appear here after they are added in the CMS.
          </p>
        ) : null}

        {!isLoading ? <motion.div
          className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          variants={staggerContainer}
        >
          {skillCategories.map(([category, categorySkills]) => {
            const fallbackIcon = categoryIcons[category as keyof typeof categoryIcons] ?? Code2;
            const Icon = getCmsIcon(categorySkills[0]?.icon, fallbackIcon);
            return (
              <motion.div
                key={category}
                className="group h-full rounded-lg border border-border bg-card p-6 shadow-soft transition-colors hover:border-primary/35"
                variants={fadeUp}
                whileHover={{ y: -5 }}
              >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-11 w-11 place-items-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">{categorySkills.length} skills</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{category.replace("/", " / ")}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                    {categoryDescriptions[category] ?? `${categorySkills.length} skills managed in the CMS.`}
                  </p>
                  <div className="mt-6 grid gap-2">
                      {categorySkills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between gap-3 rounded-md border border-border/70 bg-muted/35 px-3 py-2.5 transition-colors hover:bg-muted"
                        >
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="h-1.5 w-16 overflow-hidden rounded-full bg-border" aria-label={`${skill.level}% proficiency`}>
                            <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.min(Math.max(skill.level, 0), 100)}%` }} />
                          </span>
                        </div>
                      ))}
                  </div>
              </motion.div>
            );
          })}
        </motion.div> : null}
      </div>
    </section>
  );
}
