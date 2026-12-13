// Lesson 6, part B: three stages, the shape of every CI pipeline.
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                echo 'Building the app...'
                sh 'mkdir -p output && echo "app version 1.0" > output/app.txt'
            }
        }
        stage('Test') {
            steps {
                echo 'Testing the app...'
                sh 'grep "version" output/app.txt'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Pretending to deploy output/app.txt'
                sh 'cat output/app.txt'
            }
        }
    }
}
