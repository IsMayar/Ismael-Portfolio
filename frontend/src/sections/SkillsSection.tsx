import { useEffect, useMemo, useState } from "react";
import { Code2 } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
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

  return (
    <section id="skills" className="section-pad">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">A balanced stack for web, backend, database, mobile, and delivery.</h2>
          <p className="section-copy">
            The skill set is organized around the real layers needed to plan, build, connect, and ship full-stack
            applications.
          </p>
        </FadeIn>

        {isLoading ? <p className="mt-10 text-sm text-muted-foreground">Loading skills...</p> : null}
        {!isLoading && skillCategories.length === 0 ? (
          <p className="mt-10 rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Skills will appear here after they are added in the CMS.
          </p>
        ) : null}

        <motion.div
          className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          variants={staggerContainer}
        >
          {skillCategories.map(([category, categorySkills]) => {
            const Icon = getCmsIcon(categorySkills[0]?.icon, Code2);
            return (
              <motion.div key={category} variants={fadeUp}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-2 grid h-11 w-11 place-items-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{category}</CardTitle>
                    <CardDescription>{categoryDescriptions[category] ?? `${categorySkills.length} skills managed in the CMS.`}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {categorySkills.map((skill) => (
                        <Badge key={skill.name} variant="outline">
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
