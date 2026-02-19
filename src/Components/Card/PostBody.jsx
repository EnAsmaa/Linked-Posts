import React from 'react'

export default function PostBody({image, body}) {
  return <>
    {body && <p className="mb-3">{body}</p>}
        {image && (
          <img
            className="w-full h-60 lg:h-100 object-cover object-center"
            src={image}
            alt="post image"
          />
        )}
  </>        
}
