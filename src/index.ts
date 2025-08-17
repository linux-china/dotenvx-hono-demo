import {serve} from '@hono/node-server'
import {Hono} from 'hono'
import {env} from 'hono/adapter'


const app = new Hono()


app.get('/', (c) => {
    const { ADMIN } = env<{ ADMIN: string }>(c)
    return c.text('Welcome to Hono world! If you have any questions, please contact the admin: ' + ADMIN)
})

serve({
    fetch: app.fetch,
    port: 3000
}, (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
})
