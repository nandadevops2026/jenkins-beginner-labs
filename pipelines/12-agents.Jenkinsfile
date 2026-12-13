// Lesson 12: run stages on different machines by label.
pipeline {
    agent none
    stages {
        stage('On the Jenkins server') {
            agent { label 'built-in' }
            steps {
                sh 'echo "Running on $NODE_NAME" && hostname && cat /etc/os-release | head -2'
            }
        }
        stage('On the RHEL agent') {
            agent { label 'rhel' }
            steps {
                sh 'echo "Running on $NODE_NAME" && hostname && cat /etc/os-release | head -2'
                sh 'pwd'
            }
        }
    }
}
