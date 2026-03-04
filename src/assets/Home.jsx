import { Link } from "react-router-dom";

export function Home() {
    return (
        <>
            <div className="intro">
                <div className="intro-1">
                    <h3> Professional Summary </h3>
                    <p style={{ textIndent: '20px' }}> Graduated from the University of Newcastle with a Bachelor of Information Technology, majoring in System Development, and recently completed Master of Information Technology with a specialisation in Cybersecurity at King’s Own Institute.
                        I have expertise in building performant web applications with a focus on design and security.</p>

                    <h3><br /> Education </h3>
                    <b>The University of Newcastle </b><br />
                    Bachelor of Information Technology, System Development Major (Jul 2018 - Jul 2022) <br />
                        - Focused on a whole curriculum that included core computer science courses, such as algorithms, data structures, and software engineering principles.<br />
                        - Developed strong foundations in system architecture, programming, and database management.
                        <br />
                    
                    <b><br /> King’s Own Institute </b><br />
                    Master of Information Technology, Cybersecurity Major (Nov 2022 - Jun 2024)<br />
                        - Gained expertise in cloud technologies and cybersecurity tools, including Wireshark, Burp Suite, Nessus, and Nmap. <br />
                        - Worked on hands-on projects to identify web security vulnerabilities and address risks associated with JavaScript, Cross-Site Scripting (XSS), and other common security pitfalls.<br />
                        - Completed practical exercises in web application security through platforms like DVWA (Damn Vulnerable Web Application).
                    
                    <h3><br />Relevant Coursework</h3>
                    <ul>
                        <li>Data Structures</li>
                        <li>Algorithms</li>
                        <li>Software Verification & Validation</li>
                        <li>Web Programming</li>
                        <li>Systems & Network Adminstration</li>
                        <li>Mobile App Programming</li>
                        <li>Project Management</li>
                        <li>Predictive Analytics</li>
                        <li>Statistics and Data Analysis</li>
                        <li>Advanced Database Design</li>
                        <li>Applied Cybersecurity</li>
                        <li>Digital Forensics</li>
                    </ul>


                    <h3> <br />Technologies</h3>
                    <p> <b>Languages:</b> HTML, SCSS, TypeSecript, Python, Java, SQL, PHP, Regex, Scripting <br /></p>
                    <p> <b>Libraries and ecosystem: </b> React, NodeJS, MySQL, Selenium, AWS, Cloudflare, Git, Docker<br /></p>

                    
                </div >
                <div className="intro-2">
                    <h3> Personal Projects</h3>
                    <div className="carousel">
                        <Link to="work/Tic-Tac-Toe">  <div> <h3>Tic Tac Toe</h3> <img className="thumb-png" src='/ttt5.png' /><p>Classic javascript multiplayer game</p></div> </Link>
                        <Link to="work/Compound-Visualiser">  <div> <h3>Compound Visualiser</h3> <img img className="thumb-png" src='/compound-visualiser3.jpg' /> <p>See how your savings can grow over time</p></div> </Link>
                        <Link to="work/Expense-Calculator">  <div> <h3>Expenses Calculator</h3><img className="thumb-png" src='/expenses-calculator.png' /> <p>Analyse your expenses on a weekly, fortnightly, monthly and quarterly basis</p></div> </Link>
                        <Link to="work/Web-Socket-App">  <div> <h3>Websocket app</h3> <img className="thumb-png" src='/chat-websocket.png' /><p>Real time interactive chat app</p></div> </Link>
                        <Link to="work/Countdown">  <div> <h3>Countdddown app</h3> <img className="thumb-png" src='/countdown.png' /><p>Countdown app to prevent you sidetracking</p></div> </Link>
                        {/* <Link to="work/Calendar">  <div> <h3>Calendar</h3> <img src='/calendar.png' /><p>Calendar to see all the months continuously with week numbers</p></div> </Link> */}
                        <a href="/work/calendar/" target="_blank" rel="noopener noreferrer">
                            <div>
                                <h3>Calendar</h3>
                                <img className="thumb-png" src='/calendar.png' />
                                <p>Calendar to see all the months continuously with week numbers</p>
                            </div>
                        </a>
                    </div>

                            {/* <Link to="work/Flatmates-Listing-Tracker">  <div> <h3>Flatmates listing tracker</h3><img src='/placeholder-square.png' /> <p>Receive all new accommodation listings directly to your inbox</p></div> </Link> */}
                            {/* <Link to="work/First-Glance"> <div> <h3> First Glance</h3> <img src='/placeholder-square.png' /> <p>Gives you information about stocks, weather & exchange rates</p></div> </Link> */}
                            {/* <Link to="work/Sudoku-Solver">  <div> <h3>Sudoku Buddy</h3> <img src='/placeholder-square.png' /><p>Sudoku buddy can either provide a hint or solve the puzzle for you  </p></div> </Link> */}
                            {/* <Link to = "work/Xero-Mate">  <div> <h3>Xero Mate</h3> <img src = '/xeromate.png'/><p>Custom Data visualisation app that uses Xero API made for Pilkadaris Advisory.   </p></div> </Link> */}

                    {/* <div className="intro-4">
                        <h3> <br /> What I'm up to:</h3>
                        <p> <b>Learning list for Q4:</b> i) Advanced NodeJS concepts: multithreading, networking and security. ii) Oderbook implementation in TypeScript<br /></p>
                        <p> <b>Currently Reading:</b> i) DDIA by Martin Kleppmann ii) Clean Code by Robert Cecil Martin aka Uncle Bob <br /></p>
                        <p id="lastupdated"> Last updated on: 09/09/2024 </p>
                    </div> */}

                </div>
            </div >

        </>
    )
}
