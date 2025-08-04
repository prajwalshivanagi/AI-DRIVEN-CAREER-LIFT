// app/(auth)/sign-in/[[...sign-in]]/page.jsx
import { SignIn } from "@clerk/nextjs";

const Page = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <SignIn />
    </div>
  );
};

export default Page;

