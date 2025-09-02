import About from "./About";
// import Brand from "./Brand"
import Contact from "./Contact";
import Hero from "./Hero";
import Package from "./Package";
import Service from "./Service";
import bgimge from "../../assets/Imagesnew/Bgimageabout.jpeg";
function Home() {
  return (
    <>
      <Hero />
      <Service />
      <About />

      <Package  subheading={"About Friends Telecom"}  heading={" Your Trusted Outsourcing Partner in Telecom"} image={bgimge} />
      <Contact />
      {/* <Brand/> */}
    </>
  );
}

export default Home;
