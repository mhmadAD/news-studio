# Day 1 Update

Today I collected 15 Arabic news articles and built a simple API using FastAPI, SQLModel and SQLite.

I created the database, added the GET, POST, PUT and DELETE endpoints, and implemented filtering by source. I also created the seed.py file and tested the endpoints using Swagger UI.

I faced some issues with datetime and Git, but I managed to fix them and learned how to resolve merge conflicts.

I updated the README, pushed all changes to GitHub, and the pull request is ready for review.

# Project: https://github.com/mhmadAD/news-studio

# Pull Request: https://github.com/mhmadAD/news-studio/pull/1


----------------------------------------------------------------------------
# Day 1 | Study: What DevOps is + Linux basics


### DevOps Cycle - News Studio

![DevOps Cycle](../docs/devops-cycle.jpg)


# linux commands:

### Linux Commands
- `sudo apt update` — Updates the list of available packages and versions using admin permissions.
- `sudo apt upgrade -y` — Installs available package updates using admin permissions and automatically confirms with -y.

- `wsl -d Ubuntu` — Starts the Ubuntu Linux environment on Windows.
- `cd ~` — Moves to the home directory.
- `echo Hi` — Prints Hi in the terminal.
- `ls` — Lists files and directories.
- `pwd` — Shows the current directory path.
- `mkdir new_directory` — Creates a new directory.
- `cd new_directory` — Moves into the directory.
- `cd new_directory; mkdir www; pwd` — Runs three commands in sequence.
- `mkdir -p /tmp/asia/india/bangalore` — Creates nested directories.
- `rm -r /tmp/mydir1` — Removes a directory and its contents.
- `cp -r mydir1 /tmp/mydir2` — Copies a directory and all its contents to a new directory.
- `sudo apt install tree -y` — Installs tree and automatically confirms.
- `tree -d -L 2 /` — Displays system directories up to two levels.
- `tree -d /tmp` — Displays directories inside /tmp as a tree.
- `touch new_file.txt` — Creates an empty file if it does not exist.
- `cat > new_file.txt` — Writes or replaces file content.
- `cat new_file.txt` — Displays file content.
- `cp new_file.txt copy_file.txt` — Copies a file.
- `mv new_file.txt sample_file.txt` — Renames a file.
- `whoami` — Displays the current username.
- `id` — Displays user and group information.
- `ssh aparna@192.168.1.2` — Allows secure remote access to another computer or server.
- `sudo ls /root` — Lists the root user's directory with elevated permissions.
- `curl https://news-studio-backend.onrender.com/health` — Sends a request to check backend health.
- `wget https://example.com/ -O sample.html` — Downloads content and saves it to a file.
- `clear` — Clears the terminal screen.
- `ls /etc/*release*` — Lists files in /etc containing release in their names.
- `cat /etc/os-release` — Displays Linux distribution information.
- `sudo apt install rpm` — Installs the RPM package management tool.
- `sudo apt install tree` — Installs the tree package.
- `sudo apt remove tree` — Removes the tree package.
- `dpkg -l tree` — Displays package installation information.
- `vi practice.txt` — Opens a file for editing in the terminal.


