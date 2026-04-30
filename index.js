const app = require('./app')
const { port } = require('./src/config/env')
const { startHelloWorldCron } = require('./src/cron/helloWorldCron')

app.listen(port, () => {
  console.log(`Crabstack API running on http://localhost:${port}`)
  startHelloWorldCron(`http://localhost:${port}`)
})
