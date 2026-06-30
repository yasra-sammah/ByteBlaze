import { ToastContainer, toast } from 'react-toastify';


export const getBlogs = ()=>{
    let blogs = []
    const storeBlogs = localStorage.getItem("blogs")
    if(storeBlogs){
        blogs = JSON.parse(storeBlogs)
    }
    return blogs

}

// save
 export const saveBlog = (blog)=>{
  let blogs = getBlogs()
  const isExist = blogs.find(b => b.id === blog.id)
  if(isExist){
   return toast.error("This Blog is already exist in Bookmarks")
  }else{
    blogs.push(blog)
    localStorage.setItem("blogs" , JSON.stringify(blogs))
    return toast.success("Successfully Bookmarked")
  }
 }

//  delete 

export const deletBlog = (id)=>{
    let blogs = getBlogs()
    const remaining = blogs.filter(b => b.id !== id)
 localStorage.setItem("blogs" , JSON.stringify(remaining))
 toast.success("Blog removed from Bookmarked")
}

