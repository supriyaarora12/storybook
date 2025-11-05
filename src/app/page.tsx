'use client';

import { Input } from "@/stories/input/Input";
import "@/stories/input/input.css";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-4xl font-bold mb-12 text-black dark:text-zinc-50">
          Storybook
        </h1>
        
        <div className="flex flex-col gap-6 w-full max-w-md">
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
              Input Components:
            </h2>
            <Input size="sm" placeholder="Small input" />
            <Input size="md" placeholder="Medium input" />
            <Input size="lg" placeholder="Large input" />
          </div>
        </div>
      </main>
    </div>
  );
}
