import React, { useEffect, useState } from "react";
import { sendSinglePost } from "../Services/PostServices";
import { useParams } from "react-router-dom";
import PostCard from "../Components/PostCard";
import PostsLoading from "../Components/PostsLoading";
import { useQuery } from "@tanstack/react-query";
export default function PostDetailsPage() {
  const { id } = useParams();

  const {data:post}= useQuery({
    queryKey:['singlePost'],
    queryFn:()=>sendSinglePost(id),
    select:(data)=>data?.data.post
  })

  return (
    <>
      <div className="w-4/6 mx-auto">
        { post?<PostCard post={post} commentLimit={post.comments.length}/>:<PostsLoading/>  }
      </div>
    </>
  );
}
