import React from "react";
// import AuthContainer from "../component/AuthContainer";

const ProtectedLayout = ({ children }) => {
  // const { user } = useAuth();
  // if (!user) {
  //   return <div>Redirecting to login...</div>;
  // }
  return (
    <div>
      {/* <AuthContainer> */}
      <div className="mh-90">{children}</div>
      {/* </AuthContainer> */}
    </div>
  );
};

export default ProtectedLayout;
