// import { infoNotify } from "@utils/toast-notify/toastify";
import React, { useCallback } from "react";
import { authClient } from "../../../lib/auth-client";
import { errorNotify } from "@utils/toast-notify/toastify";

const ContinueWithGoogleButton = () => {
  console.log(location.origin);

  const handleGoogleSignIn = useCallback(async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${location.origin}/home`,
        errorCallbackURL: `${location.href}`,
      });
    } catch (error) {
      if (error instanceof Error) {
        errorNotify(error);
        return;
      } else {
        errorNotify(error);
      }
    }
  }, []);

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      className="w-full h-10 rounded border border-slate-300 bg-white hover:bg-slate-50 transition-all flex items-center justify-center gap-3 font-medium text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
    >
      <img
        draggable={false}
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="google"
        className="w-5 h-5"
      />
      Continue with Google
    </button>
  );
};

export default ContinueWithGoogleButton;
