// Lesson 6, part A: the smallest useful pipeline.
pipeline {
    agent any
    stages {
        stage('Hello') {
            steps {
                echo 'Hello from my first pipeline'
                sh 'whoami && pwd'
            }
        }
    }
}
