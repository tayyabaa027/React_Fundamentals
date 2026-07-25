
import React from 'react'

const Jobcards = (props) => {
    //-----------------------------------HOW PROPS WORK--------------------------------------------
    return (
        <div className="jobparent">

            <div className="header">
                <div>
                    <img src={props.logo} alt="Meta Logo" />
                </div>
                <button className="save-btn">Save</button>
            </div>

            <div className="main">
                <div>
                    <div className="company">
                        <h3>{props.company}</h3>
                        <span>1 week ago</span>
                    </div>

                    <h2>{props.title}</h2>

                    <div className="buttonsdisplay">
                        <button>{props.type1}</button>
                        <button>{props.type2}</button>
                    </div>
                </div>
            </div>

            <div className="footer">
                <div className="salary">
                    <h2>{props.salary}</h2>
                    <p>Mumbai, India</p>
                </div>

                <button className="apply-btn">
                    Apply Now
                </button>
            </div>

        </div>
    )
}

export default Jobcards
