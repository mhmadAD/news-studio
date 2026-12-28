# DevOps Glossary

## Terms from Day 1

1. DevOps

Def: A way of warking to imrove communication and collaboration between the deveploment teams and operations teams, automates processes and makes software development and deplyment more faster while keeping the app stable.
----
Ex: In news-studio, I used Docker to make the app easier to run it in differnet env., and I used Render, Versel to automate deployment.

2. Software Development Lifecycle (SDLC)

Def: The stages a software project goes through starting from planning and understanding the client requirements, then designing which involves detailed technical planning, coding, testing, deployment and maintaning the app.
----
Ex: In news-studio, I understand the project requiremnts, develped the backend amd frontend, tested the features, and deployed the app using Render and Versel. 

3. CI (Continuous Integration):

Def: A practice that reduces code integration problems between developers and helps detect errors earl by frequently merging code changes and automating the build and testing processes.
----
Ex:


4. CD (Continuous Delivery)

Def: Automating the process of preparing the app for deployment which it is always ready to be deployed but production deployment need human approval.

----

Ex:


5. CD (Continuous Deployment)

Def: Definition: Automatically deploying the application to production after all required tests and checks
pass, without need human approval.
----

Ex:

6. pipline

Def: a series of automated steps used to apply CI/CD by connecting processes together and running them in a specific order Instead of performing each of these processes manually.

----
Ex:

7. Build

Def: a process that happens after writing the code to make it ready to run or deployment.
----
Ex: In news-studio, I use `npm run build` to prepare the frontend code for deployment.

8. Artifact

Def: The output of the build process
----
Ex: In news-studio, the `dist` folder generated after running `npm run build` is a build artifact.


9. Environment


Def: The environment where the app runs, including the settings, libraries, and resources that needs to run the app.

----
Ex:  In news-studio, I have a local development environment and a production environment on Render and Vercel.


10. Development

Def:  An environment where developers write, modify, and test the code before deployment.
----
Ex: In news-studio, I run the backend and frontend locally on my computer during development.


11. staging

Def: An environment where we test the app after development and before deploying it to users. It is similar to the production environment.

Ex:


12. Production

Def: The environment where the app is running and available to real users.

----
Ex:  In news-studio, backend is deployed on Render and frontend on Vercel, where users can access the app.


13. deploy

Def: The process of publishing and running the app in a target environment.
----
Ex: In news-studio, I deployed the backend to Render and the frontend to Vercel.

14. Release

Def: Making a new version of the application available to users, including new features, improvements, or fix the bugs.

----
Ex: In news-studio, I released the first version of the app when I made it available to users through Render and Vercel.

15. rollback

Def: The process of returning to a previous version of the app that was working correctly to avoid problems in the new version.
----
Ex: 

16. server

Def:  A device or software that provides services or resources to other devices or applications by receiving requests and responding to them.
----
Ex: In news-studio, backend server on Render receives requests, processes, and returns responses.

17. operating system

Def: Software that manages computer resources, like as the CPU, memory, and storage, that allows
applications to run.
----
Ex: In news-studio, I use Windows 

18. Linux distribution

Def: An operating system based on the Linux kernel
----
Ex: In news-studio, backend Docker image uses python:3.12-slim, which is based on Debian Linux.

19. kernel

Def: The core part of the OS that manages hardware resources and allows software to communicate with hardware.
----
Ex: 


20. shell

Def: a program that interprets and executes the commands we enter in the terminal.
----
Ex: In news-studio, I use PowerShell to run commands like as npm run build.

21. terminal


Def:  An interface where we enter commands for the shell to interpret and execute, and where we can see the results.
----
Ex: In news-studio,, I use the VS Code terminal to run commands and view their results.

22. root user


Def: A user with the highest level of permissions in Linux, who can access and manage all parts of the system 
----
Ex:

23. sudo

Def: a command that allows an authorized user to execute commands with root permissions
----
Ex:


24. package manager


Def:  a tool used to install, update, remove, and manage software packages
----
Ex:

25. service (daemon)


Def: A program that runs in the background of the operating system to provide specific services without having to start it manually for every request.
----
Ex: In news-studio, the Docker daemon runs in the background to manage my containers.

26. systemd


Def: a system and service manager in Linux that manages system startup and controls service.
----
Ex:


