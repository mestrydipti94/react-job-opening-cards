import { Bookmark } from "lucide-react";
const Card = (props) => {
    return (
        <div className="jobcard ">

            <div className="top">
                <img className="brandlogo" src={props.brandlogo} alt="brandlogo" />
                <button className="save-btn">
                    <h1>SAVE</h1>
                    <Bookmark size={15} />
                </button>
            </div>

            <div className="center">
                <div className="center-text">
                    <h5 className="companyname"> {props.companyname} </h5>
                    <h6 className="jobposted-date"> {props.dateposted}</h6>
                </div>

                <h3 className="role"> {props.role} </h3>
                <div className="btntag">
                    <button className="tag1"> {props.tag1}</button>
                    <button className="tag2"> {props.tag2} </button>
                </div>
            </div>

            <div className="bottom">
                <div className="left">
                    <h5 className="pay">{props.pay} </h5>
                    <h6 className="location"> {props.location}</h6>
                </div>
                <button>
                    Apply Now
                </button>
            </div>

        </div>
    )
}

export default Card