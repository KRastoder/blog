import { BlogPost, User } from "@/types/index";
import Post from "./admin/Post";


interface HomePageInterface {
    posts: BlogPost,
    admin: User,
}

export default function HomePage({ posts, admin }: HomePageInterface) {
    return (
        <div className=" flex flex-col mt-8  gap-10">
            <div className="flex flex-col gap-5">
                <h1 className="text-center text-6xl">Welcome {admin.name}</h1>

                <h1 className="text-4xl text-center">All posts</h1>
            </div>
            <section className="w-1/2 m-auto flex flex-col gap-1">
                {posts.map(post => (
                    <Post
                        key={post.id}
                        id={post.id}
                        title={post.title}
                        content={post.content}
                    />
                ))}
            </section>
        </div>
    )
}
