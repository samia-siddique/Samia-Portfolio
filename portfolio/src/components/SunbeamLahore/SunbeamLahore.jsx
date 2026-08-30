import React from "react";
import "./SunbeamLahore.css";
import assets from "../../assets/assets";

const SunbeamLahore = () => {
    return (
        <div className="sunbeam">
            <div className="sunbeam-left">
                <div className="sunbeam-heading">
                    <h2>Sunbeam Lahore</h2>
                    <p>Teaching + Organizing</p>
                </div>

                <p className="sunbeam-intro">
                    I co-organized and taught a hands-on web development workshop for girls
                    aged 13–18, with <strong>150+ registrations</strong> and{" "}
                    <strong>70+ attendees</strong>. Most participants were complete beginners,
                    so I guided them from their first lines of HTML and CSS to building and
                    shipping their own projects.
                </p>



                <div className="sunbeam-taught">
                    <h3>What I Taught</h3>
                    <div className="sunbeam-skills">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>VS Code</span>
                        <span>GitHub</span>
                        <span>Shipping</span>
                    </div>
                </div>

                <div className="sunbeam-result">
                    <h3>The Result</h3>
                    <p>
                        One of the participants I taught, who started with little
                        to no coding experience, went on to become the
                        <strong> runner-up</strong> in the project competition.
                    </p>
                </div>
            </div>

            <div className="sunbeam-right">
                <div className="sunbeam-image-card teaching-img">
                    <img
                        src={assets.teachingSunbeam}
                        alt="Teaching the Sunbeam web development workshop"
                    />
                    <span className="sunbeam-image-label">
                        teaching web dev
                    </span>
                </div>

                <div className="sunbeam-image-card shirts-img">
                    <img
                        src={assets.shirtsSunbeam}
                        alt="Sunbeam participants wearing event shirts"
                    />
                </div>

                <div className="sunbeam-image-card learning-img">
                    <img
                        src={assets.girlsLearning}
                        alt="Sunbeam participants learning"
                    />
                </div>

                <div className="sunbeam-image-card group-img">
                    <img
                        src={assets.groupSunbeam}
                        alt="Sunbeam Lahore group"
                    />
                </div>

                <div className="sunbeam-image-card slides-img">
                    <img
                        src={assets.slidesSunbeam}
                        alt="Sunbeam workshop slides"
                    />
                </div>
            </div>
        </div>
    );
};

export default SunbeamLahore;
