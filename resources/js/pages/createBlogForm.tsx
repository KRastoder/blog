import { Form } from "@inertiajs/react";

 
 export default function createBlogForm(){
    return (
        <div>
            <Form action="/store-blog" method="POST">
                <input type="text" name="title" placeholder="title" />
                <input type="text" name="contentt"  placeholder="content"/>
                <button type="submit">Submit</button>
            </Form>
        </div>
    )
 }
