"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  const reload = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div>
      <p>Product Page Error: {error.message}</p>
      <button onClick={()=>reset()}>Reload</button>
      <button onClick={() => reload()}>Try again</button>
    </div>
  );
}
