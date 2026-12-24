import { Suspense } from "react";
import ReviewChild from "./reviewChild";

const ReviewPage = async ({
  params,
}: {
  params: Promise<{ reviewId: string }>;
}) => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <ReviewChild params={params} />
        {/* <h1>Review Page - {reviewId}</h1> */}
      </Suspense>
    </div>
  );
};

export default ReviewPage;
