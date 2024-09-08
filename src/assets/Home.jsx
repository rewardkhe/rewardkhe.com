import { Link } from "react-router-dom";

export function Home() {
    return (
        <>
            <div className="intro">
                <div className="intro-1">
                    <h3> Professional Summary </h3>
                    <p style={{ textIndent: '20px' }}> Graduated from the University of Newcastle with a Bachelor of Information Technology, majoring in System Development, and recently completed Master of Information Technology with a specialisation in Cybersecurity at King’s Own Institute.
                        <br />I have expertise in building performant web applications with a focus on design and security.  I am currently seeking entry-level opportunities in web or software development roles.</p>

                    <h3><br /> Education </h3>
                    <b>The University of Newcastle </b>
                    <p>Bachelor of Information Technology, System Development Major &nbsp; [Jul 2018 - Jul 2022] <br />
                        Gained experience with cloud technology and cybersecurity tools such as Wireshark, Burp Suite, Nessus and Nmap</p>

                    <b>King’s Own Institute</b>
                    <p> Master of Information Technology, Cybersecurity Major [Nov 2022 - Jun 2024] <br />
                        Completed many computer science core courses as electives. Notable subjects are mentioned in the below section.
                    </p>

                    <h3><br />Relevant Coursework</h3>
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
                </div >
                <div className="intro-2">
                    <h3> Personal Projects</h3>
                    <div className="carousel">
                        {/* <Link to = "work/Xero-Mate">  <div> <h3>Xero Mate</h3> <img src = '/xeromate.png'/><p>Custom Data visualisation app that uses Xero API made for Pilkadaris Advisory.   </p></div> </Link> */}
                        <Link to="work/Tic-Tac-Toe">  <div> <h3>Tic Tac Toe</h3> <img src='/ttt5.png' /><p>Classic javascript multiplayer game</p></div> </Link>
                        <Link to="work/Compound-Visualiser">  <div> <h3>Compound Visualiser</h3> <img src='/compound-visualiser3.jpg' /> <p>Imagine how much your small savings can grow</p></div> </Link>
                        <Link to="work/Expense-Calculator">  <div> <h3>Expenses Calculator</h3><img src='/expenses-calculator.png' /> <p>Analyse your expenses on a weekly, fortnightly, monthly and quarterly basis</p></div> </Link>
                        {/* <Link to="work/Flatmates-Listing-Tracker">  <div> <h3>Flatmates listing tracker</h3><img src='/placeholder-square.png' /> <p>Receive all new accommodation listings directly to your inbox</p></div> </Link> */}
                        {/* <Link to="work/First-Glance"> <div> <h3> First Glance</h3> <img src='/placeholder-square.png' /> <p>Gives you information about stocks, weather & exchange rates</p></div> </Link> */}
                        {/* <Link to="work/Sudoku-Solver">  <div> <h3>Sudoku Buddy</h3> <img src='/placeholder-square.png' /><p>Sudoku buddy can either provide a hint or solve the puzzle for you  </p></div> </Link> */}
                        <Link to="work/Web-Socket-App">  <div> <h3>Websocket app</h3> <img src='/chat-websocket.png' /><p>Real time interactive chat app</p></div> </Link>

                    </div>
                </div>
            </div >

        </>
    )
}
