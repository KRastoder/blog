interface Post {
    id: number;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
}
interface Admin{
  name : string
}

interface HomePageInterface{
  posts:Post,
  admin:Admin,
}

export default function HomePage({ posts, admin }:HomePageInterface) {
    return (
        <div>
            <h1>Welcome {admin.name}</h1>

            <h1>All posts</h1>
            <section>
                {posts.map(post => (
                    <div key={post.id}>
                        <h2>{post.title}</h2>
                        <p>{post.content}</p>
                    </div>
                ))}
            </section>
        </div>
    )
}
