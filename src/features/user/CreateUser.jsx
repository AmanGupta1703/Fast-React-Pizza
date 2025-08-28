import { useState } from "react";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button } from "../../ui";
import { updateUsername } from "./userSlice";

function CreateUser() {
  const [username, setUsername] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(ev) {
    ev.preventDefault();

    if (!username) return;
    dispatch(updateUsername(username));
    navigate("/menu");
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-6">👋 Welcome! Please start by telling us your name:</p>

      <input
        type="text"
        placeholder="Your full name"
        className="inline-block w-72 rounded-full border border-stone-200 px-4 py-2 text-sm transition-all duration-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none md:text-base"
        value={username}
        onChange={(ev) => setUsername(ev.target.value)}
      />

      <div className="mt-8">
        {username !== "" && (
          <Button buttonType="submit" type="primary">
            Start ordering
          </Button>
        )}
      </div>
    </form>
  );
}

export default CreateUser;
