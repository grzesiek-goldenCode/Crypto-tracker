import { ReactNode } from "react";

type PageContentProps = {
  // title: string;
  children: ReactNode;
};

function PageContent({ children }: PageContentProps) {
  return (
    <div className="text-center mt-4">
      {/* <h1 className="text-2xl m-3">{title}</h1> */}
      {children}
    </div>
  );
}

export default PageContent;
