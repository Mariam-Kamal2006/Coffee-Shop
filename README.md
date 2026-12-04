# Coffee Shop — Docker & Kubernetes Project

A simple Coffee Shop web page, packaged as a Docker image, published on Docker Hub, and deployed on Kubernetes with 3 replicas.

## About the Project

This project was built as a university assignment to practice the basics of containerization and orchestration:

1. Build a simple web application.
2. Containerize it with a **Dockerfile** (using `nginx:alpine` as the base image).
3. Build the image and run it in a container locally.
4. Push the image to **Docker Hub**.
5. Deploy it on **Kubernetes** using a Deployment with **3 replicas** (3 Pods).

## Project Details

| Item | Value |
|---|---|
| Project name | Coffee Shop |
| Docker image (local) | `coffee-image` |
| Container name | `coffee-container` |
| Port | `8088` (host) → `80` (container) |
| Base image | `nginx:alpine` |
| Docker Hub | https://hub.docker.com/r/mariamkamal20/coffee-shop |


## Project Structure

```
.
├── Dockerfile
├── deployment.yaml
├── index.html
├── README.md
└── style.css
```

## Run Locally with Docker

**1. Build the image**

```bash
docker build -t coffee-image .
```

**2. Run the container**

```bash
docker run -d -p 8088:80 --name coffee-container coffee-image
```

**3. Open the application**

```
http://localhost:8088
```

**4. Stop and remove the container**

```bash
docker stop coffee-container
docker rm coffee-container
```

## Push the Image to Docker Hub

```bash
docker login
docker tag coffee-image mariamkamal20/coffee-shop:1.0
docker push mariamkamal20/coffee-shop:1.0
```

Image link: https://hub.docker.com/r/mariamkamal20/coffee-shop

## Deploy on Kubernetes

The Deployment runs 3 replicas of the image from Docker Hub.

```bash
kubectl apply -f deployment.yaml
kubectl get deployments
kubectl get pods
```

Expected result: 3 Pods in the `Running` state.

### Useful Commands

```bash
kubectl describe deployment <deployment-name>
kubectl logs <pod-name>
kubectl scale deployment <deployment-name> --replicas=5
kubectl delete pod <pod-name>     # a new Pod is created automatically
```

## Technologies Used

- HTML
- Docker
- Nginx (alpine)
- Docker Hub
- Kubernetes

## Author

Mariam Kamal — [GitHub](https://github.com/Mariam-Kamal2006)
