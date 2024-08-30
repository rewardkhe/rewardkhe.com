import { Link } from "react-router-dom";

export function Home() {
    return (
        <>
            <div className="intro">
                <div className="intro-1">
                    <b> Graduated from the University of Newcastle with a Bachelor of Information Technology, majoring in System Development and recently completed Master of Information Technology with a specialisation in Cybersecurity at King’s Own Institute.</b>
                    <b> I have expertise in building performant web applications with a focus on design and security.  I am currently seeking entry-level opportunities in web or software development roles.</b>
                    <h4> <br /> Relevant Coursework </h4>
                    <ul>
                        <li>Data Structures</li>
                        <li>Algorithms</li>
                        <li>Software Verification & Validation</li>
                        <li>Web Programming</li>
                        <li>Systems & Network Adminstration</li>
                        <li>Mobile Applicaiton Programming</li>
                        <li>Project Management</li>
                        <li>Predictive Analytics</li>
                        <li>Statistics and Data Analysis</li>
                        <li>Advanced Database Design</li>
                        <li>Applied Cybersecurity</li>
                        <li>Digital Forensics</li>
                    </ul>
                </div>
                <div className="intro-2">
                    <h4> Notable projects: </h4>
                    <div className="carousel">
                        {/* <Link to = "work/Xero-Mate">  <div> <h3>Xero Mate</h3> <img src = '/xeromate.png'/><p>Custom Data visualisation app that uses Xero API made for Pilkadaris Advisory.   </p></div> </Link> */}
                        <Link to="work/Tic-Tac-Toe">  <div> <h3>Tic Tac Toe</h3> <img src='/ttt5.png' /><p>Classic javascript multiplayer game</p></div> </Link>
                        <Link to="work/Compound-Visualiser">  <div> <h3>Compound Visualiser</h3> <img src='/compound-visualiser3.jpg' /> <p>Visualise how big can your small savings grow</p></div> </Link>
                        <Link to="work/Expense-Calculator">  <div> <h3>Expenses Calculator</h3><img src='/expenses-calculator.png' /> <p>This app can let you view all your expenses in weekly, fortnightly, quarterly and so on</p></div> </Link>
                        <Link to="work/Flatmates-Listing-Tracker">  <div> <h3>Flatmates listing tracker</h3><img src='/placeholder-square.png' /> <p>Keeps you posted about all new accomodation listings so you can be on top of your house hunting journey</p></div> </Link>
                        <Link to="work/First-Glance"> <div> <h3> First Glance</h3> <img src='/placeholder-square.png' /> <p>As the name suggest, it gives you information about stocks, weather and exchange rates </p></div> </Link>
                        <Link to="work/Sudoku-Solver">  <div> <h3>Sudoku Solver</h3> <img src='/placeholder-square.png' /><p>Solves sudoku by using smart algorithms and data structures</p></div> </Link>
                        <Link to="work/Web-Socket-App">  <div> <h3>Web socket app</h3> <img src='/placeholder-square.png' /><p>Real time interactive chatting application made in java websocket</p></div> </Link>

                    </div>
                </div>
            </div>

        </>
    )
}
