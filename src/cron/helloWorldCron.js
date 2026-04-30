const HELLO_WORLD_CRON_INTERVAL_MS = 9 * 60 * 1000

function startHelloWorldCron(baseUrl) {
  const requestUrl = `${baseUrl}/api/hello-world`

  const runHelloWorldRequest = async () => {
    try {
      const response = await fetch(requestUrl, { method: 'GET' })
      const data = await response.json()

      console.log(
        `[hello-world-cron] GET ${requestUrl} -> ${response.status} ${JSON.stringify(data)}`
      )
    } catch (error) {
      console.error(`[hello-world-cron] Request failed: ${error.message}`)
    }
  }

  runHelloWorldRequest()
  return setInterval(runHelloWorldRequest, HELLO_WORLD_CRON_INTERVAL_MS)
}

module.exports = { startHelloWorldCron }
