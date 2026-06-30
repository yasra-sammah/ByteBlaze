import { useEffect, useState } from "react";
import { getBlogs , deletBlog} from "../Utilities";
import Blog from "../Components/Blog";
import Empty from "../Components/Empty";


const Bookmarks = () => {
    const [blogs , setBlogs] = useState([])
    
    useEffect(()=>{
        const getBlog = getBlogs
        setBlogs(getBlog)
    },[])
    const handleDelete = (id)=>{
        deletBlog(id)
        const getBlog = getBlogs
        setBlogs(getBlog)
    }
    if(blogs <1) return <Empty message="No Bookmarks Found" address={'/blogs'} label={"Go to Blogs"}></Empty>
    return (
        <div>
           <div className="grid px-4 sm:px-5 lg:px-12 gap-8 py-12 justify-center grid-cols-1  sm:grid-cols-2 lg:grid-cols-4">
			{
                blogs.map(blog => <Blog deletBlog={true} handleDelete={handleDelete} blog={blog} key={blog.id}></Blog>)
            }
			
		</div>
        </div>
    );
};

export default Bookmarks;