import Banner from "../LandingPage/Banner";
import HomePageProducts from "../LandingPage/Products";
import Testimonials from "../LandingPage/Testimonial";

const HomePage= ()=>{
    return (<>
    <div className="homepage ">
        <Banner/>
        <HomePageProducts/>
        <Testimonials/>
    </div>
        
    </>)
}

export default HomePage;