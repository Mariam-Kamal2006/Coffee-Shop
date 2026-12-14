# Coffee Shop – Docker & Kubernetes Project

A simple Coffee Shop web application built using HTML, CSS, and Node.js, containerized with Docker, and managed using Docker Compose. The project also demonstrates deploying containerized applications on Kubernetes.

## About the Project

This project was developed as a university assignment to practice containerization and orchestration using Docker and Kubernetes.

The project demonstrates:

1. Building a Coffee Shop web application.
2. Creating Dockerfiles for the Frontend and Backend.
3. Using Nginx to serve the Frontend.
4. Using Node.js to run the Backend.
5. Building Docker Images.
6. Running multiple containers using Docker Compose.
7. Publishing Docker Images to Docker Hub.
8. Deploying the application on Kubernetes using a Deployment with 3 replicas.

## Project Details

| Item | Value |
|---|---|
| Project Name | Coffee Shop |
| Frontend | HTML, CSS, Nginx |
| Backend | Node.js |
| Base Image (Frontend) | nginx:alpine |
| Base Image (Backend) | node:20-alpine |
| Frontend Port | 8088 |
| Backend Port | 5000 |
| Containerization | Docker |
| Orchestration | Docker Compose & Kubernetes |
| Docker Hub | https://hub.docker.com/r/mariamkamal20/coffee-shop |

## Project Structure

```text
.
├── Dockerfile
├── Dockerfile1
├── index.html
├── style.css
├── index.js
├── package.json
├── compose.yaml
├── deployment.yaml
└── README.md
```

## Docker Implementation

### 1. Frontend Dockerfile

Uses `nginx:alpine` as the base image to serve the Coffee Shop website.

### 2. Backend Dockerfile

Uses `node:20-alpine` to build and run the Node.js Backend application.

### 3. Package Management

The `package.json` file defines the project dependencies and scripts required to run the Backend.

### 4. Backend Application

The `index.js` file contains the Backend server implementation.

## Running the Project with Docker Compose

Docker Compose allows us to build and run multiple services together.

**Build and start the services:**

```bash
docker compose up -d --build
```

**Check running containers:**

```bash
docker compose ps
```

**View logs:**

```bash
docker compose logs
```

**Stop the services:**

```bash
docker compose down
```

## Docker Hub

The Docker Images are published on Docker Hub.

Image Repository:

https://hub.docker.com/r/mariamkamal20/coffee-shop

## Kubernetes Deployment

The project also demonstrates Kubernetes Deployment.

The Deployment configuration runs 3 replicas of the application.

**Apply the deployment:**

```bash
kubectl apply -f deployment.yaml
```

**Check deployments:**

```bash
kubectl get deployments
```

**Check Pods:**

```bash
kubectl get pods
```

Expected result: 3 running Pods.

### Useful Kubernetes Commands

```bash
kubectl describe deployment <deployment-name>

kubectl logs <pod-name>

kubectl scale deployment <deployment-name> --replicas=5

kubectl delete pod <pod-name>
```

Kubernetes automatically creates a replacement Pod when a Pod managed by the Deployment is deleted.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Nginx
- Docker
- Docker Compose
- Docker Hub
- Kubernetes

## Author

Mariam Kamal

GitHub: https://github.com/Mariam-Kamal2006

Docker Hub: https://hub.docker.com/r/mariamkamal20/coffee-shop
