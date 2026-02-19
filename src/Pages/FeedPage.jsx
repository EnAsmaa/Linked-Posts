import PostCard from "../Components/PostCard";
import PostsLoading from "../Components/PostsLoading";
import PostForm from "../Components/PostForm";
import {useQuery } from "@tanstack/react-query";
import { sendPostRequest } from "../Services/PostServices";


export default function FeedPage() {

const {data:posts , isLoading,refetch} = useQuery({
  queryKey:['posts'],
  queryFn:sendPostRequest,
  select:(data)=>data?.data.posts
});


  return (
    <>

      <div className="w-md md:w-2xl  mx-auto">
              <PostForm/>
        {isLoading?<PostsLoading/>:posts?.map(post=><PostCard key={post.id} post={post} commentLimit={1}/>)}
      </div>
    </>
  );
}
