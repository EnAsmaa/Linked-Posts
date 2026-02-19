import axios from "axios";

export function sendCommentApi(comment,postId) {

    return axios.post(
      "https://linked-posts.routemisr.com/comments",
      {
        content:comment,
        post:postId
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

}

export async function deleteCommentApi(commentId) {
  return axios.delete(`https://linked-posts.routemisr.com/comments/${commentId}`,
      {
        headers:{
          token:localStorage.getItem('token')
        }
      }
    ) 
}

export  function getPostCommentsApi(postId) {


    return  axios.get(`https://linked-posts.routemisr.com/posts/${postId}/comments`,
      {
        headers:{
          token:localStorage.getItem('token')
        }
      }
    )

}
