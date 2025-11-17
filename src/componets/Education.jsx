import React from 'react'
import College from "../assets/images/1718112470860-EDIT-scaled-e1719485887908-1024x635.jpg"
import School from "../assets/images/educat/abc.png"
import Uni from "../assets/images/educat/uni.jpeg"
export default function Education() {
    return (
        <section className="education" id="education">

            <h1 className="heading"><i className="fas fa-graduation-cap"></i> My <span>Education</span></h1>

            <p className="qoute">Education is not the learning of facts, but the training of the mind to think.</p>

            <div className="box-container">
                {/* <div className="box">
                    <div className="image">
                        <img draggable="false" src={Uni} alt="" />
                    </div>
                    <div className="content">
                        <h3>Bachelor In Computer Science</h3>
                        <p>Virtual University of Pakistan</p>
                        <h4>2024 | Ongoing</h4>
                    </div>
                </div> */}

                <div className="box">
                    <div className="image">
                        <img draggable="false" src={College} alt="" />
                    </div>
                    <div className="content">
                        <h3>Intermediate In Computer Science</h3>
                        <p>Government Graduate College Samanabad Faisalabad</p>
                        <h4>2021-2023 | Completed</h4>
                    </div>
                </div>

                <div className="box">
                    <div className="image">
                        <img draggable="false" src={School} alt="" />
                    </div>
                    <div className="content">
                        <h3>Matric In Computer Science</h3>
                        <p>Government MC Boys High School</p>
                        <h4>2015-2021 | Completed</h4>
                    </div>
                </div>

            </div>
        </section>
    )
}
