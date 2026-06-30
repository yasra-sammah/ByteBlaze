import { Bars } from "react-loader-spinner";
const Spinner = () => {
    return (
        <div className="flex flex-col justify-center items-center mt-10 min-h-[calc(100vh-116px)]">
            <Bars
            height="80"
            width="80"
            color="#4fa94d"
            ariaLabel="bars-loading"
           
            ></Bars>
        </div>
    );
};

export default Spinner;