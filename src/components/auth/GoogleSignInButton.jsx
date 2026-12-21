import { GoogleLogin } from "@react-oauth/google";

const GoogleSignInButton = ({
  onSuccess,
  onError,
  disabled = false,
}) => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!clientId) {
    return (
      <p className="rounded-xl bg-amber-50 p-3 text-center text-xs text-amber-800">
        Google login is not configured. Add
        VITE_GOOGLE_CLIENT_ID to your client environment.
      </p>
    );
  }

  return (
    <div
      className={[
        "flex justify-center",
        disabled ? "pointer-events-none opacity-50" : "",
      ].join(" ")}
    >
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          if (credentialResponse.credential) {
            onSuccess(credentialResponse.credential);
          } else {
            onError?.();
          }
        }}
        onError={onError}
        theme="outline"
        size="large"
        shape="rectangular"
        text="continue_with"
        width="360"
      />
    </div>
  );
};

export default GoogleSignInButton;
