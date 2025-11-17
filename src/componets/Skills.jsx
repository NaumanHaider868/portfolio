import React from "react";
import HTML5 from "../assets/images/HTML5.png";
import CSS3 from "../assets/images/CSS3.png";
import Sass from "../assets/images/Sass.png";
import JavaScript from "../assets/images/JavaScrip.png";
import typescript from "../assets/images/Typescript2.svg.png";
import TailWindCSS from "../assets/images/TailwindCSS.png";
import Bootstrap from "../assets/images/Bootstrap.png";
import MUI from "../assets/images/mui.png";
import chakra from "../assets/images/chakra.jpeg";
import Shadcn from "../assets/images/shadcn.png";
import ReactIcon from "../assets/images/React-icon.svg.png";
import NextJs from "../assets/images/Nextjs.svg";
import redux from "../assets/images/redux.svg";
import Node from "../assets/images/nodejs.png";
import express from "../assets/images/express3.png";
import MongoDB from "../assets/images/mongo.png";
import Mysql from "../assets/images/mysql.png";
import Supabase from "../assets/images/supabase.png";
import ChartJs from "../assets/images/chartjs.png";
import ApexJs from "../assets/images/apexchart.png";
import EChart from "../assets/images/echart.png";
import Git from "../assets/images/git.png";
import GitLab from "../assets/images/gitlab.png";
import Prisma from "../assets/images/prisma.png";
import Mongooes from "../assets/images/mongoose.png";
import TypeOrm from "../assets/images/typeorm.png";
import Paypal from "../assets/images/paypal.png";
import Stripe from "../assets/images/stripe.png";
import Vercel from "../assets/images/vercal.png";
import Netlify from "../assets/images/netlify.png";
import TanStack from "../assets/images/tanstackpng.png";
import Jira from "../assets/images/jira.png";
import FreedCamp from "../assets/images/freedcamp.png";
import ClickUp from "../assets/images/clickup.png";

const SkillGroup = ({ skills }) => (
  <div className="skill-group" style={{ textAlign: "center" }}>
    <div className="row">
      {skills.map(({ src, alt, name, small }, index) => (
        <div className="bar" key={index}>
          <div className="info">
            <img src={src} alt={alt} />
            <span>
              {name}{" "}
              {small && <small style={{ fontSize: "11px" }}>{small}</small>}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="heading">
        <i className="fas fa-laptop-code"></i> Skills & <span>Abilities</span>
      </h2>

      <div className="container" style={{ width: "fit-content" }}>
        <SkillGroup
          skills={[
            { src: HTML5, alt: "HTML5", name: "HTML5" },
            { src: CSS3, alt: "CSS3", name: "CSS3" },
            { src: Sass, alt: "Sass", name: "Sass/Scss" },
            { src: JavaScript, alt: "JavaScript", name: "JavaScript" },
            { src: typescript, alt: "TypeScript", name: "TypeScript" },
            { src: ReactIcon, alt: "ReactJs", name: "ReactJs" },
            { src: NextJs, alt: "NextJs", name: "NextJs" },
            {
              src: redux,
              alt: "Redux Toolkit",
              name: "Redux",
              small: "Toolkit",
            },
            { src: Node, alt: "NodeJs", name: "NodeJs" },
            { src: express, alt: "Express Js", name: "Express Js" },
            { src: MongoDB, alt: "MongoDB", name: "MongoDB" },
            { src: Mysql, alt: "MySQL", name: "MySQL" },
            { src: Supabase, alt: "Supabase", name: "Supabase" },
            { src: Mongooes, alt: "Mongoose", name: "Mongoose" },
            { src: Prisma, alt: "Prisma", name: "Prisma" },
            { src: TypeOrm, alt: "TypeORM", name: "TypeORM" },
            { src: TanStack, alt: "TanStack", name: "TanStack" },
            { src: Jira, alt: "Jira", name: "Jira" },
            { src: FreedCamp, alt: "FreedCamp", name: "FreedCamp" },
            { src: ClickUp, alt: "ClickUp", name: "ClickUp" },
          ]}
        />
      </div>

      <div className="container" style={{ width: "fit-content" }}>
        <SkillGroup
          skills={[
            { src: TailWindCSS, alt: "Tailwind", name: "Tailwind" },
            { src: Bootstrap, alt: "Bootstrap", name: "Bootstrap" },
            { src: MUI, alt: "MUI", name: "MUI" },
            { src: chakra, alt: "Chakra", name: "Chakra UI" },
            { src: Shadcn, alt: "Shadcn", name: "Shadcn" },
          ]}
        />
      </div>

      <div className="container" style={{ width: "fit-content" }}>
        <SkillGroup
          skills={[
            { src: ChartJs, alt: "ChartJs", name: "ChartJs" },
            { src: ApexJs, alt: "ApexChart", name: "ApexChart" },
            { src: EChart, alt: "EChart", name: "EChart" },
            { src: Git, alt: "GitHub", name: "GitHub" },
            { src: GitLab, alt: "GitLab", name: "GitLab" },
          ]}
        />
      </div>

      <div className="container" style={{ width: "fit-content" }}>
        <SkillGroup
          skills={[
            { src: Paypal, alt: "PayPal", name: "PayPal" },
            { src: Stripe, alt: "Stripe", name: "Stripe" },
            { src: Vercel, alt: "Vercel", name: "Vercel" },
            { src: Netlify, alt: "Netlify", name: "Netlify" },
            // { src: GitLab, alt: "GitLab", name: "GitLab" },
          ]}
        />
      </div>
    </section>
  );
}
