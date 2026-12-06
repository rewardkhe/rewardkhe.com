import { Link } from "react-router-dom";

export function Home() {
    return (
        <>
            <div className="intro">
                <div className="intro-1">
                    <h3 style={{ marginTop: '5px' }}> Professional Summary </h3>
                    <p style={{ marginBottom: '0px' }}> Software engineer focused on building performant and reliable systems, with experience developing real-time applications and scalable backend services. Strong interest in systems programming, low-latency architectures, and security-focused engineering.</p>

                    <h3 style={{ marginTop: '0px' }} ><br /> Education </h3>
                    <b>The University of Newcastle </b><br />
                    Bachelor of Information Technology, System Development Major (Jul 2018 - Jul 2022) <br />
                        <ol>
                            <li>Completed core computer science coursework, including algorithms, data structures, networking, operating systems, and software engineering principles.</li> 
                            <li>Built strong foundations in system architecture, programming, and database management.</li> 
                        </ol>
                    
                    <b>King’s Own Institute </b><br />
                    Master of Information Technology, Cybersecurity Major (Nov 2022 - Jun 2024)<br />
                        <ol>
                            <li>Developed practical knowledge of cloud technologies and cybersecurity tools, including Wireshark, Burp Suite, Nessus, and Nmap.</li>
                            <li>Conducted hands-on projects testing to identify web security vulnerabilities and address risks associated with JavaScript, Cross-Site Scripting (XSS), and other common security pitfalls.</li>
                            <li>Completed practical exercises in web application security using platforms such as DVWA.</li>
                        </ol>
                    <h3 style={{ marginTop: '0px' }} ><br />Relevant Coursework</h3>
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
                        <p> <b>Languages:</b> Python, TypeScript, C#, Java, SQL, PHP, Regex, Scripting <br /></p>
                        <p> <b>Frontend and Backend: </b> React, HTML, CSS, Node.js, REST APIs, WebSockets, PostgreSQL, Redis <br /></p>
                        <p> <b>Infrastructure and Tools: </b> AWS, Cloudflare, Docker, Git, CI/CD, Selenium, Bash</p> 

                </div >
                <div className="intro-2">
                    <h3 style={{ marginBottom: '0px'}}> Personal Projects</h3>                    
                        <div className="carousel" style= {{ marginBottom: '1em' }}>
                        
                        <Link to="work/Tic-Tac-Toe">  <div> <h3>Tic Tac Toe</h3> <img className="thumb-png" src='/ttt5.png' /><p>Classic javascript multiplayer game</p></div> </Link>
                        <Link to="work/Compound-Visualiser">  <div> <h3>Compound Visualiser</h3> <img img className="thumb-png" src='/compound-visualiser3.jpg' /> <p>See how your savings can grow over time</p></div> </Link>
                        <Link to="work/Expense-Calculator">  <div> <h3>Expenses Calculator</h3><img className="thumb-png" src='/expenses-calculator.png' /> <p>Analyse your expenses on a weekly, fortnightly, monthly and quarterly basis</p></div> </Link>
                        <Link to="work/Countdown">  <div> <h3>Countdddown app</h3> <img className="thumb-png" src='/countdown.png' /><p>Countdown app to prevent you sidetracking</p></div> </Link>
                        <Link to="work/weather-app">  <div> <h3>Weather App</h3> <img className="thumb-png" src='/weather-app.png' /><p>Compare weather across different cities with a time period slider.</p></div> </Link>
                        <a href="/PracticeTyping/">
                            <div>
                                <h3>Practice Typing</h3>
                                <p>A focused typing practice app with progress tracking.</p>
                            </div>
                        </a>
                        {/* <Link to="work/Calendar">  <div> <h3>Calendar</h3> <img src='/calendar.png' /><p>Calendar to see all the months continuously with week numbers</p></div> </Link> */}
                        <a href="/work/calendar/" target="_blank" rel="noopener noreferrer">
                            <div>
                                <h3>Calendar</h3>
                                <img className="thumb-png" src='/calendar.png' />
                                <p>Calendar to see all the months continuously with week numbers</p>
                            </div>
                        </a>
                        {/* <Link to="work/Web-Socket-App">  <div> <h3>Websocket</h3> <img className="thumb-png" src='/chat-websocket.png' /><p>Real time interactive chat app</p></div> </Link> */}
                    </div>
                </div>
            </div >
        </>
    )
}
