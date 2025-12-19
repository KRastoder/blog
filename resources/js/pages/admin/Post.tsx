import { BlogPost } from "@/types";
import { Form } from "@inertiajs/react";

export default function Post({ id, title, content }: BlogPost) {
    return (
        <article className="bg-gray-800 text-gray-100 rounded-lg shadow-lg p-6 mb-4 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-400">ID: {id}</span>
                <span className="text-xl text-gray-500">{new Date().toLocaleDateString()}</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 text-white">{title}</h2>
            <p className="text-gray-300 text-xl">{content}</p>
            <div className="flex justify-end mt-4 gap-2">
                <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded shadow">
                    Edit
                </button>
                <Form action={`/delete-post/${id}`} method="POST">
                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow">
                        Delete
                    </button>
                </Form>
            </div>
        </article>
    );
}
