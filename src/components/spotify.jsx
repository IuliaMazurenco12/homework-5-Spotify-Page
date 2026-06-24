import styles from './styles.module.css';

import spotifyLogo from '../assets/spotifyLogo.svg';
import appleLogo from '../assets/appleLogo.svg';
import googleLogo from '../assets/googleLogo.svg';
import twitterLogo from '../assets/twitterLogo.svg';

function Header() {
    return (
        <header className={styles.header}>
            <img src={spotifyLogo}
                alt='Spotify'
                className={styles.spotifyLogo} />
        </header>
    );
}

function Hero() {
    return (
        <section className={styles.hero}>
            <h1 className={styles.title}>LIFE IS WASTED ON THE LIVING</h1>
        </section>
    );
}

function SignInButton() {
    return (
        <div className={styles.signInWrapper}>
            <p className={styles.signInText}>Sign in<br />with</p>
            <div className={styles.iconGroup}>
                <img src={appleLogo} alt="Apple Logo" className={styles.icon} />
                <img src={googleLogo} alt="Google Logo" className={styles.icon} />
                <img src={twitterLogo} alt="Twitter logo" className={styles.icon} />
            </div>

        </div>
    );
}

/*узнала что так можно собрать весь документ и добавить в app.jsx только этот последний компонент*/
function Spotify() {
    return (
        <div className={styles.page}>
            <Header />
            <main className={styles.main}>
                <Hero />
                <SignInButton />
            </main>
        </div>
    );
}

export default Spotify;