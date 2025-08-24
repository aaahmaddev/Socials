import Aos from 'aos';
import { useEffect } from 'react';
import './index.css'
import PorfileImg from '../../assets/images/profile.jpg'
import InstagramLogo from '../../assets/images/iLogo.png'
import TgLogo from '../../assets/images/tgLogo.png'
import GmailLogo from '../../assets/images/gmailLogo.png'
import YouTubeLogo from '../../assets/images/yIcon.png'
import GitHubLogo from '../../assets/images/GitHubLogo.png'
import Vklogo from '../../assets/images/vk.png'
import ChessLogo from '../../assets/images/chess.png'

const Home = () => {
    useEffect(() => {
        Aos.init();
    }, []);

    // 🔗 universal funksiya
    const openLink = (url) => {
        window.open(url, "_blank");
    };

    

    return (
        <>
            <div className="main">
                <div className="main-container">
                    <div className="main-inner d-flex justify-content-center align-items-center flex-wrap">
                        <div className='me-lg-5'>
                            <div className='d-flex justify-content-center'>
                                <img className='profile-img imf-fluid' src={PorfileImg} alt="" />
                            </div>
                            <div className='text-center'>
                                <h3 className='text-light fw-bolder mt-2 '>AHMADJAAN</h3>
                                <p className='text-light fw-bolder'>Kxu bosa</p>
                            </div>
                        </div>

                        {/* Instagram */}
                        <div className="col-12 d-flex justify-content-center flex-wrap">
                            <div 
                                className="box instagram d-flex align-items-center" 
                                onClick={() => openLink("https://instagram.com/aahmad_.xd")}
                            >
                                <img className='logo img-fluid' src={InstagramLogo} alt="Instagram" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>INSTAGRAM</span>
                                </div>
                            </div>

                            <div 
                                className="box d-flex align-items-center mt-lg-3 mt-4" 
                                onClick={() => openLink("https://t.me/lucky_cw")}
                            >
                                <img className='logo telegram img-fluid' src={TgLogo} alt="Telegram" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>TELEGRAM</span>
                                </div>
                            </div>
                        </div>

                        {/* Gmail + YouTube */}
                        <div className="col-12 d-flex justify-content-center flex-wrap mt-lg-3 mt-4">
                            <div 
                                className="box gmail d-flex align-items-center" 
                                onClick={() => openLink("https://mail.google.com/mail/?view=cm&fs=1&to=gamerahmadjon@gmail.com")}
                            >
                                <img className='logo img-fluid' src={GmailLogo} alt="Gmail" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>GMAIL</span>
                                </div>
                            </div>

                            <div 
                                className="box youtube d-flex align-items-center mt-lg-3 mt-4" 
                                onClick={() => openLink("https://youtube.com/@sstrongyt")}
                            >
                                <img className='logo img-fluid' src={YouTubeLogo} alt="You Tube" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>YOU TUBE</span>
                                </div>
                            </div>
                        </div>

                        {/* GitHub + VK + Chess */}
                        <div className="col-12 d-flex justify-content-center flex-wrap mt-lg-3 mt-4">
                            <div 
                                className="box github d-flex align-items-center" 
                                onClick={() => openLink("https://github.com/aaahmaddev")}
                            >
                                <img className='logo img-fluid' src={GitHubLogo} alt="GitHub" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>GIT HUB</span>
                                </div>
                            </div>

                            <div 
                                className="box vk d-flex align-items-center mt-lg-3 mt-4" 
                                onClick={() => openLink("https://vk.com/strongyt55")}
                            >
                                <img className='logo img-fluid' src={Vklogo} alt="VK" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>VK</span>
                                </div>
                            </div>

                            <div 
                                className="box chess d-flex align-items-center mt-lg-3 mt-4 mb-3" 
                                onClick={() => openLink("https://www.chess.com/member/m1raxmedov")}
                            >
                                <img className='logo img-fluid' src={ChessLogo} alt="Chess" />
                                <div className='test d-flex justify-content-center'>
                                    <span className='text-light text-decoration-none fw-bolder'>CHESS.COM</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;
