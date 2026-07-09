pipeline {
    agent any

    parameters {
        choice(name: 'ENV', choices: ['dev', 'qa', 'uat', 'staging'], description: 'Target environment')
        choice(name: 'TEST_SUITE', choices: ['smoke', 'sanity', 'regression', 'full'], description: 'Test suite to run')
        choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit', 'edge'], description: 'Browser')
    }

    environment {
        ENV = "${params.ENV}"
        HEADLESS = 'true'
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps ${params.BROWSER}'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    def testCommand = "npx playwright test --project=${params.BROWSER}"
                    switch(params.TEST_SUITE) {
                        case 'smoke':
                            testCommand += ' --grep @smoke'
                            break
                        case 'sanity':
                            testCommand += ' --grep @sanity'
                            break
                        case 'regression':
                            testCommand += ' --grep @regression'
                            break
                        default:
                            break
                    }
                    sh testCommand
                }
            }
        }

        stage('Generate Allure Report') {
            steps {
                sh 'npm run allure:generate || true'
            }
        }

        stage('Email Reports') {
            steps {
                withCredentials([
                    string(credentialsId: 'smtp-user', variable: 'SMTP_USER'),
                    string(credentialsId: 'smtp-pass', variable: 'SMTP_PASS')
                ]) {
                    sh '''
                        export SMTP_HOST=${SMTP_HOST:-smtp.gmail.com}
                        export SMTP_PORT=${SMTP_PORT:-587}
                        export SMTP_FROM=${SMTP_FROM:-$SMTP_USER}
                        export REPORT_RECIPIENTS=akashdake9@gmail.com,akashdake16@gmail.com
                        export EMAIL_REPORTS_ENABLED=true
                        npm run reports:publish
                    '''
                }
            }
        }
    }

    post {
        always {
            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'reports/html',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])
            archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'screenshots/**/*', allowEmptyArchive: true
            junit 'test-results/**/*.xml'
        }
    }
}
