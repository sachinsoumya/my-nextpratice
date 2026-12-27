
import Link from "next/link";
export default function BlogPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <div className="border border-black p-4 rounded-lg shadow-lg">
        <Link href="/blog/1"><h1 className="text-2xl font-bold mb-4">Blog Page 1</h1></Link>
        <p className="text-gray-700">This is the blog page content.</p>
      </div>

      <div className="border border-black p-4 rounded-lg shadow-lg mt-4">
        <Link href="/blog/2"><h2 className="text-xl font-semibold mb-2">Blog Post 2</h2></Link>
        <p className="text-gray-700">This is the content of blog post 1.</p>
      </div>
    </div>
  );
}
