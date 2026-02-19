import { Button, Input } from "@heroui/react";
import PostBody from "./Card/PostBody";
import PostFooter from "./Card/PostFooter";
import PostHeader from "./Card/PostHeader";
import Comment from "./Comment";
import { BsFillSendFill } from "react-icons/bs";
import { useContext, useState } from "react";
import { getPostCommentsApi, sendCommentApi } from "../Services/CommentService";
import { UserContext } from "../Context/AuthContext";
import DropDownActions from "./DropDownActions";
import PostForm from "../Components/PostForm";
import {  useMutation, useQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";


export default function PostCard({ post, commentLimit }) {
  const queryClient = useQueryClient();
  const [commentContent, setCommentContent] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const { userData } =useContext(UserContext);
 ;
// console.log(userData);

  // create comment 
  const { mutate: createComments, isPending } = useMutation({
    mutationKey: ["createComment"],
    mutationFn: (content) => sendCommentApi(content, post.id),
    onSuccess: async () => {
      setCommentContent("");
      await queryClient.invalidateQueries({queryKey:["postComments",post.id]});
    },
    onError: (err) => {
      console.log(err);
    },
  });

// get post comments

  const { data: postComments} = useQuery({
    queryKey: ["postComments",post.id],
    queryFn: () => getPostCommentsApi(post.id),
    select:(data)=>data?.data.comments,
    enabled:!!post.id
  });

  return (
    <>
      {isUpdating ? (
        <PostForm isUpdating={isUpdating} setIsUpdating={setIsUpdating} post={post} />
      ) : (
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden ">
          <div className="w-full h-16 flex items-center  justify-between relative ">
            <PostHeader
              photo={post.user?.photo}
              name={post.user?.name}
              createdAt={post.createdAt}
            />
            {post.user?._id === userData?.data?.user?._id && (
              <DropDownActions postId={post.id} setIsUpdating={setIsUpdating} />
            )}
          </div>

          <PostBody body={post.body} image={post.image} />

          <PostFooter comments={postComments?.length||0} postId={post.id} />
          <div className="flex gap-3 my-2">
            <Input
              variant="bordered"
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="Comment...."
            />
            <Button
              isLoading={isPending}
              type="submit"
              disabled={commentContent.length < 2}
              color="primary"
              variant="bordered"
              className="text-2xl"
              onPress={()=>createComments(commentContent)}
            >
              <BsFillSendFill />
            </Button>
          </div>
          {postComments?.length > 0 &&
            postComments
              .slice(0, commentLimit)
              .map((comment) => (
                <Comment
                  comment={comment}
                  key={comment._id}
                  post={post}
                  
                />
              ))}
        </div>
      )}
    </>
  );
}
