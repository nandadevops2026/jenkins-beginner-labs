// Lesson 7, part F: the three-stage pipeline from lesson 6, written as a Scripted pipeline.
node {
    stage('Build') {
        echo 'Building the app...'
        sh 'mkdir -p output && echo "app version 1.0" > output/app.txt'
    }
    stage('Test') {
        echo 'Testing the app...'
        sh 'grep "version" output/app.txt'
    }
    stage('Deploy') {
        if (env.BUILD_NUMBER.toInteger() % 2 == 0) {
            echo 'Even build number: pretending to deploy'
        } else {
            echo 'Odd build number: skipping deploy'
        }
    }
}
