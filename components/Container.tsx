import React from "react";

interface IContainerProps {
  children: React.ReactNode;
}
function Container({ children }: IContainerProps) {
  return <div className="container mx-auto p-7">{children}</div>;
}

export default Container;
