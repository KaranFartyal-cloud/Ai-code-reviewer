import { Button } from "@/components/ui/button";
import { gsap } from "gsap";

const Home = () => {
  return (
    <div>
      <div className="flex flex-col items-center mt-40">
        <h1 className=" text-5xl">AI Code-Reviewer</h1>
        <p className=" mt-5 w-[700px] text-center">
          Get smart, detailed code reviews powered by AI — detect bugs, improve
          readability, and optimize performance in seconds.
        </p>

        <div className="flex items-center mt-10 gap-6">
          <Button variant="outline">See the Pricing</Button>
          <Button className="bg-blue-600 hover:bg-blue-800">
            Use our product
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
