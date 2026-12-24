"use client"

import { usePathname, useSearchParams } from "next/navigation"

export default function ReviewPageNotFound () {


    const urlPath = usePathname();

   
    console.log("urlPath -" , urlPath.split("/"));

    const productId = urlPath.split("/")[2];

    const reviewId = urlPath.split("/")[4];
;
    return (
        <div>
            <h1>404 - {productId} and {reviewId} not found</h1>
        </div>
    )
}