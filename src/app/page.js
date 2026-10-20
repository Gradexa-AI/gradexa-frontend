import Image from "next/image";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="welcome-page">

        <div className="welcome-shapes">

          <Image
            className="shape man-one"
            src="/images/signIn/man-3.png"
            alt=""
            width={350}
            height={350}
            priority
          />

          <Image
            className="shape man-two"
            src="/images/signIn/man-2.png"
            alt=""
            width={100}
            height={100}
            priority
          />

          <Image
            className="shape circle"
            src="/images/signIn/circle.png"
            alt=""
            width={100}
            height={100}
          />

          <Image
            className="shape zigzag"
            src="/images/signIn/zigzag.png"
            alt=""
            width={100}
            height={100}
          />

          <Image
            className="shape dots"
            src="/images/signIn/dot.png"
            alt=""
            width={100}
            height={100}
          />

          <Image
            className="shape background-shape"
            src="/images/signIn/sign-up.png"
            alt=""
            width={300}
            height={300}
          />

          <Image
            className="shape flower"
            src="/images/signIn/flower.png"
            alt=""
            width={100}
            height={100}
          />

        </div>

        <div className="welcome-container">

          <div className="welcome-content">

            <p className="welcome-small-title">
              AI-POWERED EDUCATION
            </p>

            <h1>
              Welcome to <span>Gradexa</span>
            </h1>

            <p className="welcome-description">
              An intelligent assessment and grading platform
              designed to make evaluation faster, smarter,
              and more personalized.
            </p>

            <div className="welcome-buttons">

              <a href="/dashboard" className="primary-button">
                Explore Dashboard
              </a>

              <a href="/signIn" className="secondary-button">
                Sign In
              </a>

            </div>

          </div>


        </div>

      </main>

      <Footer />
    </>
  );
}