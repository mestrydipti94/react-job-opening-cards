import Card from './components/Card.jsx'
import amazon from './assets/amazon.png';
import google from './assets/google.png';
import adobe from './assets/adobe.jpg';
import netflix from './assets/netflix.png';
import microsoft from './assets/microsoft.png';
import atlassian from './assets/atlassian.png';
import flipcart from './assets/flipcart.png';
import infosys from './assets/infosys.png';
import tcs from './assets/tcs.jpg';
import wipro from './assets/wipro.png';


const App = () => {

  const JobOpening = [{
    company: "Amazon",
    logo: amazon,
    posted: "5 days ago",
    role: "Frontend Developer",
    type: "Full-time",
    level: "Junior",
    salary: "₹8,000/month",
    location: "Remote, India",
  },
  {

    company: "Google",
    logo: google,
    posted: "2 days ago",
    role: "React Developer",
    type: "Internship",
    level: "Fresher",
    salary: "₹15,000/month",
    location: "Bangalore, India",
  },
  {

    company: "Microsoft",
    logo: microsoft,
    posted: "1 day ago",
    role: "Web Developer",
    type: "Full-time",
    level: "Junior",
    salary: "₹25,000/month",
    location: "Hyderabad, India",
  },
  {

    company: "Netflix",
    logo: netflix,
    posted: "3 days ago",
    role: "UI Developer",
    type: "Part-time",
    level: "Junior",
    salary: "₹12,000/month",
    location: "Remote, India",
  },
  {

    company: "Adobe",
    logo: adobe,
    posted: "4 days ago",
    role: "JavaScript Developer",
    type: "Internship",
    level: "Fresher",
    salary: "₹10,000/month",
    location: "Pune, India",
  },
  {

    company: "Flipkart",
    logo: flipcart,
    posted: "6 days ago",
    role: "Frontend Engineer",
    type: "Full-time",
    level: "Junior",
    salary: "₹30,000/month",
    location: "Bangalore, India",
  },
  {

    company: "Infosys",
    logo: infosys,
    posted: "2 days ago",
    role: "Web Developer Intern",
    type: "Internship",
    level: "Fresher",
    salary: "₹8,000/month",
    location: "Pune, India",
  },
  {

    company: "TCS",
    logo: tcs,
    posted: "1 week ago",
    role: "React Developer",
    type: "Full-time",
    level: "Junior",
    salary: "₹20,000/month",
    location: "Mumbai, India",
  },
  {

    company: "Wipro",
    logo: wipro,
    posted: "3 days ago",
    role: "Frontend Intern",
    type: "Internship",
    level: "Fresher",
    salary: "₹7,000/month",
    location: "Remote, India",
  },
  {

    company: "Atlassian",
    logo: atlassian,
    posted: "5 days ago",
    role: "React Developer",
    type: "Full-time",
    level: "Senior",
    salary: "₹50,000/month",
    location: "Remote, India",
  }]

  return (
    <div className='parent'>
      {JobOpening.map((elem, idx) => {
        return (<div key={idx}>
          <Card companyname={elem.company} brandlogo={elem.logo} dateposted={elem.posted} role={elem.role} tag1={elem.type} pay={elem.salary} tag2={elem.level} location={elem.location} />
        </div>)
      })}

    </div>
  )
}

export default App