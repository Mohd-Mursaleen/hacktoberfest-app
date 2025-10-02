import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold text-center">
        Welcome to the Appwrite + Next.js Starter Kit!
      </h1>
      <p className="text-center text-sm text-gray-500">
        Get started by editing <code className="bg-gray-100 p-1 rounded">src/app/page.tsx</code>
      </p>
    </div>
  );
}
