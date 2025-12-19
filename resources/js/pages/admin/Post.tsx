import { BlogPost } from "@/types";
import { Form } from "@inertiajs/react";
import { useState } from "react";

export default function Post({ id, title, content }: BlogPost) {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ title, content });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <article className="bg-gray-800 text-gray-100 rounded-lg shadow-lg p-6 mb-4 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-400">ID: {id}</span>
                <span className="text-xl text-gray-500">{new Date().toLocaleDateString()}</span>
            </div>

            {isEditing ? (
                <Form action={`/update-post/${id}`} method="POST">
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full mb-2 p-2 rounded text-white border-2 border-amber-50"
                    />
                    <textarea
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        className="w-full mb-2 p-2 rounded text-white border-2 border-amber-50"
                    />
                    <div className="flex justify-end gap-2">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded shadow"
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded shadow"
                        >
                            Cancel
                        </button>
                    </div>
                </Form>
            ) : (
                <>
                    <h2 className="text-2xl font-bold mb-2 text-white">{title}</h2>
                    <p className="text-gray-300 text-xl">{content}</p>
                    <div className="flex justify-end mt-4 gap-2">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded shadow"
                        >
                            Edit
                        </button>
                        <Form action={`/delete-post/${id}`} method="POST">
                            <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow">
                                Delete
                            </button>
                        </Form>
                    </div>
                </>
            )}
        </article>
    );
}
