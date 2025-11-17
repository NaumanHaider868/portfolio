import React from 'react'
import Img from "../assets/images/projects/insta.png"

export default function Projects() {
    return (
        <section className="work" id="work">

            <h2 className="heading"><i className="fas fa-laptop-code"></i> Projects <span>Made</span></h2>

            <div className="box-container">
                <div className="box tilt">
                    <img src={Img} alt="" />
                    <div className="content">
                        <div className="tag">
                            <h3>Portfolio Website</h3>
                        </div>
                        <div className="desc">
                            <p>Personal portfolio website. Don't need much info about it, just scroll down. You're here only!</p>
                            <div className="btns">
                                <a href="#" className="btn" target="_blank"><i className="fas fa-eye"></i> View</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="viewall">
                <a className="btn"><span>View All</span>
                    <i className="fas fa-arrow-right"></i>
                </a>
            </div>

        </section>
    )
}
