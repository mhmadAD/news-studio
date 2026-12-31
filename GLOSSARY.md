# DevOps Glossary

## Terms from Day 1

### 1. DevOps

**Def:** A way of warking to imrove communication and collaboration between the deveploment teams and operations teams, automates processes and makes software development and deplyment more faster while keeping the app stable.

**Ex:** In news-studio, I used Docker to make the app easier to run it in differnet env., and I used Render, Versel to automate deployment.

### 2. Software Development Lifecycle (SDLC)

**Def:** The stages a software project goes through starting from planning and understanding the client requirements, then designing which involves detailed technical planning, coding, testing, deployment and maintaning the app.

**Ex:** In news-studio, I understand the project requiremnts, develped the backend amd frontend, tested the features, and deployed the app using Render and Versel. 

### 3. CI (Continuous Integration):

**Def:** A practice that reduces code integration problems between developers and helps detect errors earl by frequently merging code changes and automating the build and testing processes.

**Ex:**


### 4. CD (Continuous Delivery)

**Def:** Automating the process of preparing the app for deployment which it is always ready to be deployed but production deployment need human approval.


**Ex:**


### 5. CD (Continuous Deployment)

**Def:** Automatically deploying the application to production after all required tests and checks
pass, without need human approval.


**Ex:**

### 6. pipline

**Def:** a series of automated steps used to apply CI/CD by connecting processes together and running them in a specific order Instead of performing each of these processes manually.


**Ex:**

### 7. Build

**Def:** a process that happens after writing the code to make it ready to run or deployment.

**Ex:** In news-studio, I use `npm run build` to prepare the frontend code for deployment.

### 8. Artifact

**Def:** The output of the build process

**Ex:** In news-studio, the `dist` folder generated after running `npm run build` is a build artifact.


### 9. Environment


**Def:** The environment where the app runs, including the settings, libraries, and resources that needs to run the app.


**Ex:**  In news-studio, I have a local development environment and a production environment on Render and Vercel.


### 10. Development

**Def:**  An environment where developers write, modify, and test the code before deployment.

**Ex:** In news-studio, I run the backend and frontend locally on my computer during development.


### 11. staging

**Def:** An environment where we test the app after development and before deploying it to users. It is similar to the production environment.

**Ex:**


### 12. Production

**Def:** The environment where the app is running and available to real users.


**Ex:** In news-studio, backend is deployed on Render and frontend on Vercel, where users can access the app.


### 13. deploy

**Def:** The process of publishing and running the app in a target environment.

**Ex:** In news-studio, I deployed the backend to Render and the frontend to Vercel.

### 14. Release

**Def:** Making a new version of the application available to users, including new features, improvements, or fix the bugs.

**Ex:** In news-studio, I released the first version of the app when I made it available to users through Render and Vercel.

### 15. rollback

**Def:** The process of returning to a previous version of the app that was working correctly to avoid problems in the new version.

**Ex:** 

### 16. server

**Def:**  A device or software that provides services or resources to other devices or applications by receiving requests and responding to them.

**Ex:** In news-studio, backend server on Render receives requests, processes, and returns responses.

### 17. operating system

**Def:** Software that manages computer resources, like as the CPU, memory, and storage, that allows
applications to run.

**Ex:** In news-studio, I use Windows 

### 18. Linux distribution

**Def:** An operating system based on the Linux kernel

**Ex:** In news-studio, backend Docker image uses python:3.12-slim, which is based on Debian Linux.

### 19. kernel

**Def:** The core part of the OS that manages hardware resources and allows software to communicate with hardware.

**Ex:**


### 20. shell

**Def:** a program that interprets and executes the commands we enter in the terminal.

**Ex:** In news-studio, I use PowerShell to run commands like as npm run build.

### 21. terminal


**Def:**  An interface where we enter commands for the shell to interpret and execute, and where we can see the results.

**Ex:** In news-studio,, I use the VS Code terminal to run commands and view their results.

### 22. root user


**Def:** A user with the highest level of permissions in Linux, who can access and manage all parts of the system 

**Ex:**

### 23. sudo

**Def:** a command that allows an authorized user to execute commands with root permissions

**Ex:**


### 24. package manager


**Def:**  a tool used to install, update, remove, and manage software packages

**Ex:**

### 25. service (daemon)


**Def:** A program that runs in the background of the operating system to provide specific services without having to start it manually for every request.

**Ex:** In news-studio, the Docker daemon runs in the background to manage my containers.

### 26. systemd


**Def:** a system and service manager in Linux that manages system startup and controls service.

**Ex:**


__________________________________________________________________________________


## Terms from Day 3


### 1. Virtual Machine (VM):

**Def:** A virtual computer that has its own operating system, kernel, and system files.

**Ex:** WSL 2 uses a lightweight virtual machine to run Linux on my Windows computer.


### 2. Hypervisor 

**Def:**  A layer responsible for creating and managing vms and allocating hardware resources such CPU and RAM.

can run directly on the hardware (Type 1) or on an existing operating system (Type 2).

**Ex:** When I use WSL 2 to run Ubuntu on my Windows computer, Hyper-V manages the virtual machine.


### 3. container:

**Def:** is an isolated environment that contains an application and its dependencies. Containers running on the same host share the same kernel. Containers are usually lighter and faster to start than virtual machines.

**Ex:** In news-studio, the frontend, backend, and PostgreSQL database run in separate containers, but sharing the same Linux kernel


### 4. Image:

**Def:** is a template used to create containers. We can pull an existing image from Docker Hub or build our own image using a Dockerfile.

**Ex:** In news-studio, I use the postgres:16 image from Docker Hub for the database and build my own backend image using a Dockerfile.



### 5. Layers:

**Def:** are parts of a Docker image that are automatically created when Docker builds the image using the instructions in a Dockerfile.

**Ex:** In news-studio, Docker creates a layer when installing the backend dependencies using the RUN instruction.


### 6. Base Image:

**Def:** is the starting image that we use to build our own Docker image.

**Ex:** In news-studio, I use python:3.12-slim as the base image for the backend because it provides a ready-to-use Python environment.


### 7. Dockerfile: 

**Def:**  is a file that contains the instructions used to build our own Docker image.

**Ex:** In news-studio, I use a Dockerfile to define the Python environment, install dependencies, copy the backend files, and specify how the application لاshould start.


### 8. Build Context:

**Def:** is the set of files and folders available to Docker when building an image based on the instructions in a Dockerfile.

**Ex:** In news-studio, I use `context: .` to allow Docker to access the project files when building the backend and frontend images.



### 9. dockerignore:

**Def:** A `.dockerignore` file is used to exclude files and folders from the build context so Docker cannot access them during the image build.

**Ex:** In news-studio, I use `.dockerignore` to exclude unnecessary and sensitive files such as `.env`, `node_modules`, and `.git`.


### 10. Registry:

**Def:** is a place used to store and share Docker images, such as Docker Hub.

**Ex:** In news-studio, Docker pulls the postgres:16 image from Docker Hub to create the database container.


### 11. Tag:

**Def:** is a label used to identify different versions of a Docker image.

**Ex:** In news-studio, I use postgres:16, where 16 is the tag that identifies the PostgreSQL major version.



### 12. Volume:

**Def:** is a storage space managed by Docker that keeps data even when a container is deleted or recreated.

**Ex:** In news-studio, I use the postgres_data volume to keep the database data even if the database container is deleted.


### 13. Bind Mount:

**Def:** connects a file or folder on the host machine directly to a path inside a container.

**Ex:**



### 14. Docker Network:

**Def:** allows containers to communicate with each other.

**Ex:** In news-studio, Docker Compose creates a network that allows the backend container to connect to the database container using the service name db and port 5432.

### 15. IP Address:

**Def:** is a numerical address used to identify a device or network interface and communicate with it over a network.

**Ex:** In news-studio, Docker assigns an IP address to each container so the containers can communicate with each other.


### 16. Port:

**Def:** is a number used to identify a specific application or service on a device for network communication.

**Ex:** In news-studio, the backend uses port 8000, the frontend uses port 5173, and PostgreSQL uses port 5432.



### 17. Port Mapping:

**Def:**  connects a port on the host machine to a port inside a container, allowing communication with the application running inside it.

**Ex:** In news-studio, I use 8000:8000 in Docker Compose to connect port 8000 on my machine to port 8000 inside the backend container.



### 18. Expose vs. Publish:

**Def:** Expose: documents the port used by an application inside a container.
         publish: maps a container port to a port on the host machine.

**Ex:** In news-studio, I use EXPOSE 8000 in the backend Dockerfile to document the port, and 8000:8000 in Docker Compose to make
the backend accessible from my machine.



### 19. Reverse Proxy:

**Def:** acts as an intermediary between the user and the backend. Instead of connecting directly to the backend, the user sends requests to the reverse proxy, which forwards them and returns the responses.

**Ex:**


### 20. Forward Proxy:

**Def:** acts as an intermediary between users and the internet. It sends requests to websites on behalf of the users and returns the responses

**Ex:**

### 21. Load Balancer:

**Def:** distributes user requests across multiple servers to reduce the load on each server and improve performance.

**Ex:**

### 22. multi-stage build:

**Def:** A way to build a Docker image using multiple stages in the same Dockerfile, keeping only what is needed to run the application in the final image.


**Ex:**

### 23. non-root user:

**Def:** A user with limited permissions used to run applications inside a container instead of running them as root for better security.

**Ex:**


### 24. healthcheck:

**Def:** A check used to verify that an application or service is running and working correctly.

**Ex:** In news-studio, the /health endpoint checks the database connection and returns 200 OK if the backend and database are working correctly.


### 25. DNS:

**Def:** A system that translates domain names and hostnames into IP addresses, allowing devices and services to communicate using names instead of IP addresses.

**Ex:** In news-studio, the backend uses the service name `db` to connect to PostgreSQL. Docker's internal DNS resolves this name to the database container's IP address.



### 26. YAML:

**Def:** is a data format used to write configuration files in a simple.

**Ex:** In news-studio, I use YAML in the Docker Compose file to define the services, ports, networks, and environment variables.

