import Child from "./child";
import { Suspense } from "react";

export const instant = false;
const lecture = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
  return (
    <div>
      <h1>Lecture Page</h1>

      <Suspense fallback={<div>Loading...</div>}>
        <Child params={params} />
      </Suspense>
    </div>
  );
};

export default lecture;
