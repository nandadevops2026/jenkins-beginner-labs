// Lessons 8 and 10: the pipeline Jenkins reads from this repository.
pipeline {
    agent any

    triggers {
        // Lesson 8: check GitHub for new commits about every 2 minutes.
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Show the commit') {
            steps {
                echo "Branch: ${env.BRANCH_NAME ?: 'not a multibranch build'}"
                sh 'git log -1 --oneline'
            }
        }
        stage('Run the script') {
            steps {
                sh './hello.sh "Jenkins"'
                echo 'Added through Git'
            }
        }
        stage('Deploy') {
            // Lesson 10: only the main branch deploys. Other branches stop after the checks.
            when { branch 'main' }
            steps {
                echo 'This is main: pretending to deploy.'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'output/report.txt', allowEmptyArchive: true
        }
    }
}
