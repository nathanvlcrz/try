const http = require('http')

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    // Adding 'return' stops the function right here
    return res.end('Welcome to our home page') 
  }
  if (req.url === '/about') {
    return res.end('Here is our short history')
  }
  
  // This only runs if NONE of the above matched
  res.end(`
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href="/">back home</a>
  `)
})

server.listen(5000)
