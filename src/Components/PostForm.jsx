import { Button } from "@heroui/react";
import { useEffect, useState } from "react";
import { createPostApi, updatePostApi } from "../Services/PostServices";
import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

export default function PostForm({ isUpdating, setIsUpdating, post }) {
  const queryClient = useQueryClient();
  const [postBody, setPostBody] = useState(post?.body ?? "");
  const [postImage, setPostImage] = useState(null);
  const [postImageUrl, setPostImageUrl] = useState(post?.image ?? "");

  function handleImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPostImage(file);
    setPostImageUrl(URL.createObjectURL(file));
    e.target.value = "";
  }

  // url to file
  async function urlToFile() {
    const res = await fetch(post.image);
    const data = await res.blob();
    const newFile = new File([data], "image", { type: "image/jpeg" });
    setPostImage(newFile);
    console.log(newFile);
  }
  useEffect(() => {
    if (isUpdating && post?.image) {
      urlToFile();
    }
  }, [isUpdating, post]);

  // create post
  const { mutate: createNewPost, isPending: postCreated } = useMutation({
    mutationFn: (formData) => createPostApi(formData),
    onSuccess: async () => {
      setPostBody("");
      setPostImageUrl(null);
      setPostImage(null);
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  // update post
  const { mutate: updatePost, isPending: postUpdated } = useMutation({
    mutationFn: ({ postId, formData }) => updatePostApi(postId, formData),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
            setIsUpdating(false);
    },
  });
  const isPending = postUpdated || postCreated;

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData();
    if (postBody) {
      formData.append("body", postBody);
    }
    if (postImage) {
      formData.append("image", postImage);
    }
    if (isUpdating) {
      updatePost({ postId: post.id, formData });
    } else {
      createNewPost(formData);
    }
  }

  return (
    <>
      <div className="bg-white  rounded-md shadow-md  py-3 px-3 my-5 overflow-hidden">
        <form onSubmit={handleSubmit}>
          <textarea
            value={postBody}
            onChange={(e) => setPostBody(e.target.value)}
            className="rounded-md border border-gray-500 w-full p-4"
            rows={4}
            placeholder="Create post, write what you want..."
          ></textarea>
          {postImageUrl && (
            <div className="relative">
              <img src={postImageUrl} className="w-full" alt="post image" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 absolute top-4 end-4 cursor-pointer"
                onClick={() => {
                  setPostImageUrl("");
                  setPostImage(null);
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </div>
          )}
          <div className="flex items-center justify-between mt-4">
            <label className="cursor-pointer flex gap-1 hover:text-blue-500">
              <input onChange={handleImage} type="file" className="hidden" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <span>Image</span>
            </label>
            
            {isUpdating && (
              <Button
                color="default"
                onPress={() => setIsUpdating(false)}
                variant="solid"
              >
                cancle
              </Button>
            )}

            <Button
              color="primary"
              type="submit"
              isLoading={isPending}
              variant="solid"
            >
              Post
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
