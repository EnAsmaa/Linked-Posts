import React, { useContext } from "react";
import PostHeader from "./Card/PostHeader";
import { UserContext } from "../Context/AuthContext";
import DropDownActions from "./DropDownActions";

export default function Comment({ comment, post }) {
  const { userData } = useContext(UserContext);

  return (
    <>
      <div className="bg-gray-100 -mx-3 -mb-3 p-2 ps-4 ">
        <div className="w-full h-16 flex items-center  justify-between relative ">
          <PostHeader
            photo={comment?.commentCreator?.photo}
            name={comment?.commentCreator?.name}
            createdAt={comment?.createdAt}
          />
          {userData?.data?.user?._id === post.user?._id && comment?.commentCreator?._id=== userData?.data?.user?._id && (
            <DropDownActions commentId={comment._id}/>
          )}
        </div>

        <p className="p-2 pb-0">{comment?.content}</p>
      </div>
    </>
  );
}
