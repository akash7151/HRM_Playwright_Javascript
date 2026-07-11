pipeline {
    agent any

    parameters {
        choice(name: 'ENV', choices: ['qa', 'dev', 'uat', 'staging'], description: 'Target environment')
        choice(name: 'TEST_SUITE', choices: ['smoke', 'sanity', 'regression', 'full'], description: 'Test suite to run')
        choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit', 'edge'], description: 'Browser')
    }

    environment {
        ENV = "${params.ENV}"
        HEADLESS = 'true'
        CI = 'true'
        PROJECT_SOURCE = 'D:/Playwright_Typescript_Framwork/OrangeHRM Enterprise Automation Framework'
        REPORT_RECIPIENTS = 'akashdake9@gmail.com,akashdake16@gmail.com'
        EMAIL_REPORTS_ENABLED = 'true'
        SMTP_HOST = 'smtp.gmail.com'
        SMTP_PORT = '587'
    }

    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 90, unit: 'MINUTES')
        timestamps()
    }

    triggers {
        cron('H 2 * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                deleteDir()
                script {
                    if (isUnix()) {
                        sh """
                            rsync -a --exclude='.git' --exclude='node_modules' --exclude='reports' --exclude='test-results' --exclude='playwright' '${env.PROJECT_SOURCE}/' .
                        """
                    } else {
                        bat """
                            robocopy "${env.PROJECT_SOURCE}" . /E /XD .git node_modules reports test-results screenshots logs .cursor playwright /XF *.log
                            if %ERRORLEVEL% LEQ 7 exit /b 0
                        """
                    }
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                        sh "npx playwright install --with-deps ${params.BROWSER}"
                    } else {
                        bat 'npm ci'
                        bat "npx playwright install ${params.BROWSER}"
                    }
                }
            }
        }

        stage('Lint') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
                    script {
                        if (isUnix()) {
                            sh 'npm run lint'
                        } else {
                            bat 'npm run lint'
                        }
                    }
                }
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    def grepFlag = ''
                    switch (params.TEST_SUITE) {
                        case 'smoke':
                            grepFlag = '--grep @smoke'
                            break
                        case 'sanity':
                            grepFlag = '--grep @sanity'
                            break
                        case 'regression':
                            grepFlag = '--grep @regression'
                            break
                        default:
                            grepFlag = ''
                    }

                    def testCmd = "npx playwright test --project=${params.BROWSER} ${grepFlag}".trim()
                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        if (isUnix()) {
                            sh testCmd
                        } else {
                            bat testCmd
                        }
                    }
                }
            }
        }

        stage('Generate Reports') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm run allure:generate || true'
                    } else {
                        bat 'npm run allure:generate || exit /b 0'
                    }
                }
            }
        }

        stage('Email Reports') {
            steps {
                script {
                    // Uses .env.report from project (copied in Checkout). Optional Jenkins creds override SMTP.
                    if (isUnix()) {
                        sh '''
                            export EMAIL_REPORTS_ENABLED=true
                            export REPORT_RECIPIENTS=akashdake9@gmail.com,akashdake16@gmail.com
                            npm run reports:publish
                        '''
                    } else {
                        bat '''
                            set EMAIL_REPORTS_ENABLED=true
                            set REPORT_RECIPIENTS=akashdake9@gmail.com,akashdake16@gmail.com
                            npm run reports:publish
                        '''
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'screenshots/**/*', allowEmptyArchive: true
            junit allowEmptyResults: true, testResults: 'test-results/**/*.xml'
            echo "Build finished: ${currentBuild.currentResult}. Reports emailed to ${env.REPORT_RECIPIENTS}"
        }
        success {
            echo 'Playwright tests completed successfully. Reports sent to akashdake9@gmail.com and akashdake16@gmail.com'
        }
        failure {
            echo 'Test execution failed. Check archived reports and email for details.'
        }
        unstable {
            echo 'Build unstable (lint warnings/errors or flaky tests). Reports still published.'
        }
    }
}
