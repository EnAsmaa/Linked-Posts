import axios from "axios";
import { header } from "framer-motion/client";

export function sendPostRequest() {
  return axios.get("https://linked-posts.routemisr.com/posts", {
    headers: {
      token: localStorage.getItem("token"),
    },
    params: {
      limit: 40,
      sort: "-createdAt",
    },
  });
}

export function sendSinglePost(postId) {
  return axios.get("https://linked-posts.routemisr.com/posts/" + postId, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
}

export function createPostApi(formData) {
  return axios.post("https://linked-posts.routemisr.com/posts", formData, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
}

export function deletePostApi(postId) {
  return axios.delete(`https://linked-posts.routemisr.com/posts/${postId}`, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });
}

export async function updatePostApi(postId,formData) {
  return axios.put(
      `https://linked-posts.routemisr.com/posts/${postId}`,formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );

}
