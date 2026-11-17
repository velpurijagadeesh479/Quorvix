@REM Maven Wrapper for Windows
@echo off
setlocal

set "MAVEN_HOME=%USERPROFILE%\.m2\wrapper\apache-maven-3.9.6"
set "MVN_CMD=%MAVEN_HOME%\bin\mvn.cmd"

if not exist "%MVN_CMD%" (
    echo Maven not found. Downloading Apache Maven 3.9.6...
    if not exist "%USERPROFILE%\.m2\wrapper" mkdir "%USERPROFILE%\.m2\wrapper"
    powershell -Command "& { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip' -OutFile '%USERPROFILE%\.m2\wrapper\maven.zip' }"
    powershell -Command "Expand-Archive -Path '%USERPROFILE%\.m2\wrapper\maven.zip' -DestinationPath '%USERPROFILE%\.m2\wrapper' -Force"
    del "%USERPROFILE%\.m2\wrapper\maven.zip"
    echo Maven 3.9.6 installed successfully.
)

"%MVN_CMD%" %*
