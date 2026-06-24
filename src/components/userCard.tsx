import { memo } from "react";
import type { Tuser } from "../types/user";

const UserCard = (userData: Tuser) => {
  return (
    <section className="max-w-[400px] min-h-[150px] w-full  border border-white p-4 ">
      <div className="flex justify-between gap-2 mb-2">
        <div className="max-w-[100px] max-h-[100px] overflow-hidden">
          <img src={userData.picture.large} alt="picture" />
        </div>
        <div>
          <div className="flex gap-2">
            <h2 className="">Name:</h2>
            <p>
              {userData.name.title} {userData.name.first} {userData.name.last}
            </p>
          </div>
          <div className="flex gap-2">
            <h2>City:</h2>
            <p>{userData.location.city}</p>
          </div>
          <div className="flex gap-2">
            <h2>State:</h2>
            <p>{userData.location.state}</p>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <h2>Email:</h2>
        <p>{userData.email}</p>
      </div>
    </section>
  );
};

export default memo(UserCard);
