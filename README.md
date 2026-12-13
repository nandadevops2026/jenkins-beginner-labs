# jenkins-beginner-labs

Practice files for the course **Jenkins from zero: a beginner course**.

| File | Lesson | What it is |
| --- | --- | --- |
| `hello.sh` | 4, 8, 10 | A small script a job runs. Writes `output/report.txt` |
| `pipelines/06-hello.Jenkinsfile` | 6 | The smallest pipeline |
| `pipelines/06-three-stages.Jenkinsfile` | 6 | Build, Test and Deploy stages |
| `pipelines/07-building-blocks.Jenkinsfile` | 7 | Parameters, environment, when, input and post |
| `pipelines/07-scripted.Jenkinsfile` | 7 | The lesson 6 pipeline in scripted form |
| `pipelines/09-credentials.Jenkinsfile` | 9 | Using a stored credential |
| `pipelines/12-agents.Jenkinsfile` | 12 | Stages on different machines |
| `Jenkinsfile` | 8, 10 | The pipeline Jenkins reads from this repository |
| `node-app/` | 11 | A tiny Node.js app with Mocha tests and its own `Jenkinsfile` |

Try the Node.js app on your own computer (needs Node.js 22):

```bash
cd node-app
npm ci
node index.js Nanda
npm test
```
