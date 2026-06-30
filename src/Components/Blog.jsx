import { Link } from "react-router-dom";
import { MdDeleteForever } from "react-icons/md";



const Blog = ({blog , deletBlog ,  handleDelete}) => {
    const {cover_image , published_at , description, title  , id} = blog
    return (
       
           <div className="relative flex ">
		   <Link to={`/blog/${id}`} className="max-w-sm transition border-2 hover:scale-105 border-primary hover:border-secondary border-opacity-30 mx-auto group hover:no-underline focus:no-underline p-6">
				<img role="presentation" className="object-cover w-full rounded h-44 bg-gray-500" src={cover_image} />
				<div className="p-6 space-y-2">
					<h3 className="text-xl text-black font-semibold group-hover:underline group-focus:underline">{title}</h3>
					<span className="text-xs  text-gray-400">{new Date(published_at).toLocaleDateString()}</span>
					<p className="text-sm  text-gray-700">{description}</p>
				</div>
				
				
			</Link>
		   {
			deletBlog && <div onClick={()=> handleDelete(id) } className="absolute p-3 rounded-full bg-success hover-scale:105 -top-5 -right-3"><MdDeleteForever scale={20} className="text-secondary  group-hover: text-primary"></MdDeleteForever>
			</div>
		   }
		   </div>
			 
		 
      
    );
};

export default Blog;