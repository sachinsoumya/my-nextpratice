import { Suspense } from "react";

const ReviewPage = async ({params}: {params:{reviewId:string}})=>{

    const {reviewId} = await params;

    return (
        <div>
            <Suspense fallback ={<div>Loading...</div>}>
                <h1>Review Page - {reviewId}</h1>
            </Suspense>
        </div>
    )
}

export default ReviewPage;