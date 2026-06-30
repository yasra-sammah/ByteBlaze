import { Link, useLoaderData, useNavigation } from "react-router-dom";
import Blog from "../Components/Blog";
import Spinner from "../Components/Spinner";

const Blogs = () => {
    const blogs = useLoaderData()
	const {id} = blogs
    const navigation = useNavigation()
	if(navigation.state === "loading") return <Spinner></Spinner>
    return (
        <div>
           <section className=" text-gray-100">
	<div className="container max-w-6xl p-6 mx-auto space-y-6 sm:space-y-12">
		<Link to={`/blog/${id}`} className="block max-w-sm gap-3 mx-auto sm:max-w-full group hover:no-underline focus:no-underline lg:grid lg:grid-cols-12 ">
			<img src={blogs[0].cover_image} alt="" className="object-fit w-full h-64 rounded sm:h-96 lg:col-span-7 " />
			<div className="p-6 space-y-5 lg:col-span-5">
				<h3 className="text-2xl font-semibold text-black sm:text-4xl group-hover:underline group-focus:underline">{blogs[0].
                title}</h3>
				<span className="text-xs text-gray-400">{new Date(blogs[0].published_at).toLocaleDateString()}</span>
				<p className="text-black ">{blogs[0].description}</p>
			</div>
		</Link>
		<div className="grid justify-center grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
			{
                blogs.slice(1 , 19).map(blog => <Blog blog={blog} key={blog.id}></Blog>)
            }
			
		</div>
		<div className="flex justify-center">
			<button type="button" className="px-6 py-3 text-sm rounded-md hover:underline bg-gray-900 text-gray-400">Load more posts...</button>
		</div>
	</div>
</section>
        </div>
    );
};

export default Blogs;