const app = require('./app')
const { port } = require('./src/config/env')

app.listen(port, () => {
  console.log(`Crabstack API running on http://localhost:${port}`)
})
