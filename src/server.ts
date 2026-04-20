import  express  from "express";
import z from "zod";

const server = express();

server.use(express.json());

server.use(express.urlencoded({ extended: true }));

server.get('/posts', async (req, res) => {

    const jsonplaceholderResponse = z.array(
        z.object({
            userId: z.number(),
            id: z.number(),
            title: z.string(),
            body: z.string()
        })
    )


    const request = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await request.json();

    const result = jsonplaceholderResponse.safeParse(data);

    if (!result.success){
        return res.status(500).json({ error: 'Ocorreu um erro interno' });
    }
    
    let totalPosts = result.data.length;

    res.json({ total: totalPosts });
});

server.listen(3000, () =>{
    console.log('Rodando: http://localhost:3000')
})