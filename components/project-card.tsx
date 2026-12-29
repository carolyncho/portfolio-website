import Image from "next/image";
import type { Project } from "@/content/site";
import { Cover } from "./cover";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { title, summary, year, role, href, image } = project;

  return (
    <li className="card">
      <div className="cover">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 760px) 60vw, 100vw"
          />
        ) : (
          <Cover index={index} />
        )}
      </div>
      <div className="card-head">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <span>{year}</span>
      </div>
      <p>{summary}</p>
      <p className="role">{role}</p>
    </li>
  );
}
