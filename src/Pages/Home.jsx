import Hero from "../Components/Hero";
import Nav from "../Components/Nav";
import Wave from "../assets/wave.svg"


const Home = () => {
    return (
          <div>
            
          <div className="min-h-[calc(100vh-116px)] flex justify-center flex-col items-center relative">
          <Hero ></Hero> 
          <img className="absolute bottom-0 w-full" src={Wave} alt="" />   
            </div> 
                
           </div>
    );
};

export default Home;