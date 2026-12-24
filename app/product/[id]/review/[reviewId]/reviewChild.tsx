import { notFound } from "next/navigation";

export default async function ReviewChild({
  params,
}: {
  params: Promise<{ reviewId: number }>;
}) {
  const { reviewId } = await params;

  if (Number(reviewId) > 100) {
    notFound();
  }

  return (
    <div>
      <h1>Review Page - {reviewId}</h1>
    </div>
  );
}
