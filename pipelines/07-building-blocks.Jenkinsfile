// Lesson 7: environment, parameters, when, post and archiving.
pipeline {
    agent any

    parameters {
        string(name: 'PERSON', defaultValue: 'Nanda', description: 'Who is this build for?')
        choice(name: 'ENVIRONMENT', choices: ['dev', 'test', 'prod'], description: 'Where to pretend to deploy')
        booleanParam(name: 'RUN_TESTS', defaultValue: true, description: 'Run the Test stage?')
    }

    environment {
        APP_NAME = 'hello-app'
        APP_VERSION = "1.0.${BUILD_NUMBER}"
    }

    stages {
        stage('Build') {
            steps {
                echo "Building ${APP_NAME} version ${APP_VERSION} for ${params.PERSON}"
                sh 'mkdir -p output && echo "$APP_NAME $APP_VERSION" > output/app.txt'
            }
        }
        stage('Test') {
            when {
                expression { params.RUN_TESTS }
            }
            steps {
                sh 'grep "$APP_NAME" output/app.txt'
            }
        }
        stage('Deploy to prod') {
            when {
                expression { params.ENVIRONMENT == 'prod' }
            }
            steps {
                input message: 'Deploy to production?', ok: 'Yes, deploy'
                echo "Deploying ${APP_VERSION} to prod"
            }
        }
        stage('Deploy to dev or test') {
            when {
                expression { params.ENVIRONMENT != 'prod' }
            }
            steps {
                echo "Deploying ${APP_VERSION} to ${params.ENVIRONMENT}"
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'output/*.txt', fingerprint: true
        }
        success {
            echo 'The build passed.'
        }
        failure {
            echo 'The build failed. Read the console output from the bottom up.'
        }
    }
}
