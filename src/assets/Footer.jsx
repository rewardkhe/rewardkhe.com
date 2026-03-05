import { useLocation } from 'react-router-dom'

export function Footer() {
    const { pathname } = useLocation()
    const isTicTacToePage = pathname.toLowerCase() === '/work/tic-tac-toe'

    return (
        <>

            <footer>
                <hr style={{ width: isTicTacToePage ? '100%' : '85%', margin: '0 auto' }} />

                {/* <p>This page has been accessed <img src="http://stuff.mit.edu/cgi/counter/rewardkhe"/> times since February 15, 2024 at an average rate of at least <img src="http://stuff.mit.edu/cgi/perday/rewardkhe"/> hits per day</p> */}
                <div className="contact">
                    <li><a href="https://github.com/rewardkhe"> Github</a> </li>
                    <li><a href="https://www.linkedin.com/in/reward-khe/"> Linkedin </a></li>
                    {/* <li><a href="tel:+61 456789123"> +61 456-789-123</a></li> */}

                </div>

                {/* <div className='animal'><div> <video width="50px" height="auto" muted autoPlay loop playsInline> <source src = "/f(1).mp4" type="video/mp4"/> </video> </div> <div> <video width="60px" height="auto" muted autoPlay loop playsInline> <source src = "/f(2).mp4" type="video/mp4"/> </video> </div> <div> <video width="80px" height="auto" muted autoPlay loop playsInline> <source src = "/f(3).mp4" type="video/mp4"/> </video> </div> <div> <video width="70px" height="auto" muted autoPlay loop playsInline> <source src = "/f(4).mp4" type="video/mp4"/> </video> </div> <div> <video width="80px" height="auto" muted autoPlay loop playsInline> <source src = "/f(5).mp4" type="video/mp4"/> </video> </div> <div> <video width="30px" height="auto" muted autoPlay loop playsInline> <source src = "/f(6).mp4" type="video/mp4"/> </video> </div> </div> */}
            </footer>
        </>
    )
}
