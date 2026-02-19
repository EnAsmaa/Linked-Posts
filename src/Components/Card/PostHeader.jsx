import image from "../../assets/profile.jpg";

export default function PostHeader({ photo, name, createdAt }) {
  return (
      <div className="flex ">
        <img
          className=" rounded-full w-10 h-10 mr-3"
          onError={(e) => (e.target.src = image)}
          src={photo}
          alt={name}
        />
        <div>
          <h3 className="text-md font-semibold ">{name}</h3>
          <p className="text-xs text-gray-500">
            {createdAt.split(".", 1).join("").replace("T", " ")}
          </p>
        </div>
      </div>

  );
}
