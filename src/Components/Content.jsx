import { useLoaderData } from "react-router-dom";
import Markdown from 'react-markdown'
import rehypeRaw from "rehype-raw";


const Content = () => {
    const blog = useLoaderData()
    const {cover_image , description, title ,tags ,body_html } = blog
    return (
        <div className=" border border-gray-300  mx-auto group hover:no-underline focus:no-underline p-6">
        <img role="presentation" className="object-cover w-full rounded h-44 bg-gray-500" src={cover_image} />
        {
            tags.map(tag => <a key={tag} rel="noopener noreferrer" href="#" className="px-3 py-1 rounded-sm hover:underline dark:bg-violet-600 dark:text-gray-50">#{tag}</a>)
        }
        <div className=" mt-6 space-y-2">
            <h3 className="text-xl text-black font-semibold group-hover:underline group-focus:underline">{title}</h3>
           <Markdown rehypePlugins={[rehypeRaw]}>{body_html}</Markdown> 
        </div>
    </div>
    );
};

export default Content;