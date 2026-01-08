// import React from 'react'
// import {Bookmark} from 'lucide-react'
// // import second from'./App.css' 
// const App = () => {
//   return (
//     <div className="parent">
//       <div className='card'>
//         <div className="top">
//           <img src="data:image/png;base64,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" alt="Amazon" />
//           <button>SAVE <Bookmark size={12} color='' /> </button>
//         </div>
//         <div className="center">
//         <h3>Amazon <span>5days ago</span></h3>
//         <h2>Sinor UI/UX Designer</h2>
//         {/* <div className='tag'></div> */}
//         <div className='tags'>
//           <h4>Part time</h4>
//           <h4>Senior level</h4>
//         </div>
//         <div className='button'>
//           <div>
//               <h3>$120/hr</h3>
//               <p>Bangalore</p>
//             <button>Apply Now</button>
//           </div>
//         </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App
import Card from './components/Card'

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$90/hour",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$110/hour",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
      companyName: "Google",
      datePosted: "1 week ago",
      post: "Cloud Solutions Architect",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$85/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$75/hour",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-1967.jpg?width=672&height=454&name=ibm-logo-1967.jpg",
      companyName: "IBM",
      datePosted: "2 days ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hour",
      location: "New York, USA"
    },
    {
      brandLogo: "https://www.pngplay.com/wp-content/uploads/13/Tesla-Logo-PNG-HD-Quality.png",
      companyName: "Tesla",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$80/hour",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
      companyName: "NVIDIA",
      datePosted: "3 weeks ago",
      post: "GPU Programmer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hour",
      location: "Santa Clara, USA"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOVjTWaheo4E99cgYZ6y14tpsgHlm0VN8Hw&s",
      companyName: "Oracle",
      datePosted: "8 days ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Mumbai, India"
    }
  ];


  return (
    <div className='parent'>
      {jobOpenings.map(function (elem,idx) {
        return <div key={idx}>
          <Card company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} brandLogo={elem.brandLogo} pay={elem.pay} tag2={elem.tag2} />
        </div>
      })}
    </div>
  )
}

export default App