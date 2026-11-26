import defaultLogo from "./assets/3.png";

function About ({ image = defaultLogo, about }) {
    return (
        <aside>
            <img src={ image || defaultLogo } alt="blog logo" />
            <p>{about}</p>
        </aside>
    );
}

export default About;