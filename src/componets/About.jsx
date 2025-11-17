import React from "react";
import Image from "../assets/images/secondPic.jpeg";
export default function About() {
  return (
    <section class="about" id="about">
      <h2 class="heading">
        <i class="fas fa-user-alt"></i> About <span>Me</span>
      </h2>

      <div class="row">
        <div class="image">
          <img draggable="false" class="tilt" src={Image} alt="" />
        </div>
        <div class="content">
          <h3>I'm Nauman</h3>
          <span class="tag">Full Stack Developer</span>

          <p>
            Experienced Web Developer with 4+ years of hands-on experience in
            two different software companies, where I collaborated with diverse
            teams and experts in the field. I gained deep knowledge in frontend
            development using ReactJS, and later expanded into full-stack MERN
            development. Currently working with Node.js, Prisma, MySQL, and
            Express.js on a SaaS-based SEO platform. I specialize in building
            user-friendly UIs, optimizing performance, and delivering scalable
            backend solutions. Fast learner, reliable, and passionate about
            solving real business problems through clean and efficient code.
          </p>

          <div class="box-container">
            <div class="box">
              <p>
                <span> email : </span> naumanhaider868@gmail.com
              </p>
              <p>
                <span> place : </span> Faisalabad, Punjab, Pakistan - 03821
              </p>
            </div>
          </div>

          {/* <div class="resumebtn">
            <a href="https://drive.google.com/file/d/1rZiXl562q7aVyk1kJ2nO85YBAq8ixTiw/view" target="_blank"
              class="btn">
              <span>Resume</span>
              <i class="fas fa-chevron-right"></i>
            </a>
          </div>  */}
        </div>
      </div>
    </section>
  );
}
