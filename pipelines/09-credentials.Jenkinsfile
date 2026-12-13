// Lesson 9: use a stored username and password without ever writing it in the file.
pipeline {
    agent any
    stages {
        stage('Use a secret') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'demo-login',
                                                  usernameVariable: 'DEMO_USER',
                                                  passwordVariable: 'DEMO_PASS')]) {
                    // Single quotes: the shell reads the variables, Groovy never sees the secret.
                    sh 'echo "Logging in as $DEMO_USER"'
                    sh 'echo "The password is $DEMO_PASS"'
                    sh 'echo "Password length: ${#DEMO_PASS} characters"'
                }
            }
        }
    }
}
