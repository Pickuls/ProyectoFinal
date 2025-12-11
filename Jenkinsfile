pipeline {
    agent any
    environment {
        REGISTRY = "registry.hub.docker.com/tu_usuario"
        IMAGE = "transaction-validator"
        TAG = "latest"
    }
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Install deps') { steps { sh 'npm install' } }
        stage('Unit tests') { steps { sh 'npm test' } }
        stage('Build image') { steps { sh "docker build -t $REGISTRY/$IMAGE:$TAG ." } }
        stage('Push image') {
            steps {
                withCredentials([string(credentialsId: 'dockerhub-pass', variable: 'PASS')]) {
                    sh "echo $PASS | docker login -u tu_usuario --password-stdin"
                    sh "docker push $REGISTRY/$IMAGE:$TAG"
                }
            }
        }
        stage('Deploy to Kubernetes') { steps { sh "./scripts/deploy.sh" } }
    }
}
