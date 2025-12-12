#!/bin/bash

: << 'COMMENT'
Deploying a React.js Web Application
Handling build and runtime errors
COMMENT

echo "************ Deployment Starts ***************"

# Step 1: Clone the code
code_clone() {
    if [ -d "Shell_Scripting" ]; then
        echo "Directory already exists. Pulling latest changes..."
        cd Shell_Scripting
        git pull
    else
        echo "Cloning the code..."
        git clone https://github.com/Shahid1309/Shell_Scripting.git
        cd Shell_Scripting
    fi
}

# Step 2: Install Requirements
install_requirements() {
    echo "Installing Docker..."
    sudo apt-get update -y
    sudo apt-get install docker.io -y
}

# Step 3: Enable Services
require_restart() {
    sudo systemctl enable docker
    sudo systemctl start docker
}

# Step 4: Deploy Application
deploy() {
    echo "Building Docker Image..."
    docker build -t fitness-app .

    echo "Running Container..."
    docker run -d -p 8080:80 --name fitness-container fitness-app
}

# Execute Steps with Error Handling
if ! code_clone; then
    echo "❌ Code cloning failed"
    exit 1
fi

if ! install_requirements; then
    echo "❌ Installation failed"
    exit 1
fi

if ! require_restart; then
    echo "❌ Service start failed"
    exit 1
fi

if ! deploy; then
    echo "❌ Deployment failed"
    exit 1
fi

echo "*************** Deployment Successful ***************"
