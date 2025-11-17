import React from 'react'

export default function Experience() {
    return (
        <section className="experience" id="experience">

            <h2 className="heading"><i className="fas fa-briefcase"></i> Experience </h2>

            <div className="timeline">
                <div className="container left">
                    <div className="content">
                        <div className="tag">
                            <h2><a href="https://www.linkedin.com/company/dgsol-the-creative-marketing-agency/">DGSOL - The Creative Marketing Agency</a></h2>
                        </div>
                        <div className="desc">
                            <h3>Full Stack Developer | Full Time</h3>
                            <p>Feb 2025 - Ongoing</p>
                        </div>
                    </div>
                </div>

                <div className="container right">
                    <div className="content">
                        <div className="tag">
                            <h2><a href="https://www.linkedin.com/company/riemannsystems/about/">Riemann Systems</a></h2>
                        </div>
                        <div className="desc">
                            <h3>Front-End Web Developer | React Js | Full Time</h3>
                            <p>Jul 2023 - Mar 2025</p>
                        </div>
                    </div>
                </div>

                <div className="container left">
                    <div className="content">
                        <div className="tag">
                            <h2><a href="https://www.linkedin.com/company/riemannsystems/about/">Riemann Systems</a></h2>
                        </div>
                        <div className="desc">
                            <h3>Front-End Web Developer | React Js | Internship</h3>
                            <p>Jan 2023 - Jul 2023</p>
                        </div>
                    </div>
                </div>

            </div>

            {/* <div className="morebtn">
          <a href="/experience" className="btn"><span>View All</span>
              <i className="fas fa-arrow-right"></i>
          </a>
      </div> */}
        </section>
    )
}
