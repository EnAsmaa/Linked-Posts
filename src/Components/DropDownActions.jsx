import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Spinner,
} from "@heroui/react";
import { deleteCommentApi } from "../Services/CommentService";
import { deletePostApi } from "../Services/PostServices";
import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
export default function DropDownActions({ commentId, postId,setIsUpdating }) {
  const queryClient = useQueryClient();
  const { mutate: deletePost, isPending: isDeletingPost } = useMutation({
    mutationFn: (postId) => deletePostApi(postId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const { mutate: deleteComment, isPending: isDeletingComment } = useMutation({
    mutationFn: (commentId) => deleteCommentApi(commentId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["postComments", postId],
      });
    },
  });

  function handleDelete() {
    if (commentId) {
      deleteComment(commentId);
    } else if (postId) {
      deletePost(postId);
    }
  }
  // update Post


  return (
    <>
      <div className="absolute right-0 top-2 ">
        {isDeletingComment || isDeletingPost ? (
          <Spinner />
        ) : (
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <svg
                className="w-5 h-5 outline-0 cursor-pointer"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#b0b0b0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </DropdownTrigger>

            <DropdownMenu aria-label="Actions">
              <DropdownItem key="edit" onClick={()=>setIsUpdating(true)} >
                Edit
              </DropdownItem>
              <DropdownItem
                key="delete"
                color="danger"
                className="text-danger"
                onClick={handleDelete}
              >
                Delete
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </div>
    </>
  );
}
