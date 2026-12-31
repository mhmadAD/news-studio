
# Day 2 - Linux Lab

## Task 1: Users and Groups

### Commands

```bash
sudo groupadd developers
sudo useradd -m mohammad
sudo usermod -aG developers mohammad
id mohammad
```

### Output

```text
uid=1001(mohammad) gid=1002(mohammad) groups=1002(mohammad),1001(developers)
```

### Explanation

I created a group called developers and a user called mohammad. Then I added the user to the group and used the id command to check the result.

---


## Task 2: File Ownership and Permissions

### Commands

```bash
sudo mkdir /tmp/news-studio-lab
ls -ld /tmp/news-studio-lab
sudo chown root:developers /tmp/news-studio-lab
ls -ld /tmp/news-studio-lab
sudo chmod 775 /tmp/news-studio-lab
ls -ld /tmp/news-studio-lab
sudo -u mohammad touch /tmp/news-studio-lab/test.txt
ls -l /tmp/news-studio-lab
id mhmad
touch /tmp/news-studio-lab/test2.txt
```

### Output

Before changing ownership:

```text
drwxr-xr-x 2 root root 40 Dec 29 09:26 /tmp/news-studio-lab
```

After changing ownership:

```text
drwxr-xr-x 2 root developers 40 Dec 29 09:26 /tmp/news-studio-lab
```

After changing permissions:

```text
drwxrwxr-x 2 root developers 40 Dec 29 09:26 /tmp/news-studio-lab
```

Testing mohammad:

```text
-rw-r--r-- 1 mohammad mohammad 0 Dec 29 10:02 test.txt
```

Testing mhmad:

```text
touch: cannot touch '/tmp/news-studio-lab/test2.txt': Permission denied
```

### Explanation

I created a folder and changed its group to developers using chown. Then I used chmod to give the group write permission. I tested both users. Mohammad could create a file, but mhmad could not because he is not in the developers group.

---
## Task 3: Find and Grep

### Commands

```bash
find . -type f -name "*.py"

find . -type f -name "*.py" -not -path "*/venv/*" -not -path "*/.venv/*" -not -path "*/node_modules/*"

grep -rn --include="*.py" --exclude-dir=venv --exclude-dir=.venv --exclude-dir=node_modules "health" .
```

### Output

**Find:**

```text
./backend/config.py
./backend/database.py
./backend/llm_service.py
./backend/main.py
./backend/ml_service.py
./backend/models.py
./backend/policy_loader.py
./backend/prompt_loader.py
./backend/schemas.py
./backend/seed.py
./backend/test_api.py
./backend/test_gemini.py
./evals/evaluate.py
```

**Grep:**

```text
./backend/main.py:52:@app.get("/health")
./backend/main.py:53:def health_check():
```

### Explanation

I used find to search for Python files in my project. The first command returned many library files, so I excluded the library folders. Then I used grep to search for the word health inside Python files and found it in main.py.

---


## Task 4: Install and Manage Nginx

### Commands

```bash
sudo apt install nginx -y
sudo systemctl start nginx
systemctl status nginx --no-pager
sudo systemctl stop nginx
systemctl status nginx
```

### Output

**After starting Nginx:**

```text
Active: active (running)
Main PID: 684 (nginx)
Tasks: 9
Memory: 7.3M
```

**After stopping Nginx:**

```text
Active: inactive (dead)
Main PID: 684 (code=exited, status=0/SUCCESS)
nginx.service: Deactivated successfully.
```

### Explanation

I installed Nginx using apt. Then I used systemctl to start the service and check its status. Finally, I stopped the service and checked its status again.

I learned how to manage services in Linux using systemctl.

---
## Task 5: Open Ports

### Commands

```bash
sudo ss -tulpn
sudo systemctl start nginx
sudo ss -tulpn
```

### Output

**Before starting Nginx:**

```text
Netid  State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port  Process
udp    UNCONN  0       0       127.0.0.54:53       0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=18))
udp    UNCONN  0       0       127.0.0.53%lo:53    0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=16))
udp    UNCONN  0       0       10.255.255.254:53   0.0.0.0:*
udp    UNCONN  0       0       127.0.0.1:323       0.0.0.0:*         users:(("chronyd",pid=210,fd=4))
udp    UNCONN  0       0       127.0.0.1:323       0.0.0.0:*
udp    UNCONN  0       0       [::1]:323           [::]:*
udp    UNCONN  0       0       [::1]:323           [::]:*            users:(("chronyd",pid=210,fd=5))
tcp    LISTEN  0       4096    127.0.0.53%lo:53    0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=17))
tcp    LISTEN  0       1000    10.255.255.254:53   0.0.0.0:*
tcp    LISTEN  0       4096    127.0.0.54:53       0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=19))
```

**After starting Nginx:**

```text
Netid  State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port  Process
udp    UNCONN  0       0       127.0.0.54:53       0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=18))
udp    UNCONN  0       0       127.0.0.53%lo:53    0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=16))
udp    UNCONN  0       0       10.255.255.254:53   0.0.0.0:*
udp    UNCONN  0       0       127.0.0.1:323       0.0.0.0:*         users:(("chronyd",pid=210,fd=4))
udp    UNCONN  0       0       127.0.0.1:323       0.0.0.0:*
udp    UNCONN  0       0       [::1]:323           [::]:*
udp    UNCONN  0       0       [::1]:323           [::]:*            users:(("chronyd",pid=210,fd=5))
tcp    LISTEN  0       4096    127.0.0.53%lo:53    0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=17))
tcp    LISTEN  0       1000    10.255.255.254:53   0.0.0.0:*
tcp    LISTEN  0       4096    127.0.0.54:53       0.0.0.0:*         users:(("systemd-resolve",pid=63,fd=19))
tcp    LISTEN  0       511     0.0.0.0:80          0.0.0.0:*         users:(("nginx",pid=862,fd=5),("nginx",pid=861,fd=5),("nginx",pid=859,fd=5),("nginx",pid=858,fd=5),("nginx",pid=857,fd=5),("nginx",pid=856,fd=5),("nginx",pid=855,fd=5),("nginx",pid=854,fd=5),("nginx",pid=853,fd=5))
tcp    LISTEN  0       511     [::]:80             [::]:*            users:(("nginx",pid=862,fd=6),("nginx",pid=861,fd=6),("nginx",pid=859,fd=6),("nginx",pid=858,fd=6),("nginx",pid=857,fd=6),("nginx",pid=856,fd=6),("nginx",pid=855,fd=6),("nginx",pid=854,fd=6),("nginx",pid=853,fd=6))
```

### Explanation

I used `ss -tulpn` to check the open ports and the programs using them.

Before starting Nginx, I found ports 53 and 323. After starting Nginx, port 80 appeared in the output.

I learned how to check open ports and identify the processes using them.

---
## Task 6: Process Management

### Commands

```bash
sleep 3600 &
ps -p 953
top -p 953
kill 953
ps -p 953
```

### Output

**Starting the process:**

```text
[1] 953
```

**Finding the process using ps:**

```text
PID TTY          TIME CMD
953 pts/0    00:00:00 sleep
```

**Monitoring the process using top:**

```text
top - 12:09:27 up 11:31,  1 user,  load average: 0.00, 0.00, 0.00
Tasks:   1 total,   0 running,   1 sleeping,   0 stopped,   0 zombie
%Cpu(s):  0.0 us,  0.1 sy,  0.0 ni, 99.9 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   7764.2 total,   7159.3 free,    520.1 used,    237.1 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   7244.2 avail Mem

    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
    953 mhmad     20   0   17644   7808   6656 S   0.0   0.1   0:00.01 sleep
```

**Stopping the process using kill:**

```text
[1]+  Terminated                 sleep 3600
```

**Checking the process after stopping it:**

```text
PID TTY          TIME CMD
```

### Explanation

I started a process in the background using `sleep 3600 &`. Then I used `ps` to find the process and `top` to monitor its CPU and memory usage.

I used `kill` to stop the process and checked again using `ps` to make sure it was stopped.

I learned how to find, monitor, and stop processes in Linux.

---
## Task 7: Log Files

### Commands

```bash
curl http://localhost
sudo tail -n 20 /var/log/nginx/access.log
sudo tail -f /var/log/nginx/access.log
```

In another terminal:

```bash
curl http://localhost
```

### Output

**Reading the last 20 lines:**

```text
::1 - - [29/Dec/2026:11:03:22 +0200] "GET /?utm_source=chatgpt.com HTTP/1.1" 200 409 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
::1 - - [29/Dec/2026:11:03:22 +0200] "GET /favicon.ico HTTP/1.1" 404 197 "http://localhost/?utm_source=chatgpt.com" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
::1 - - [29/Dec/2026:11:03:30 +0200] "GET / HTTP/1.1" 200 615 "-" "curl/8.18.0"
::1 - - [29/Dec/2026:12:14:55 +0200] "GET / HTTP/1.1" 200 615 "-" "curl/8.18.0"
```

**New logs while using tail -f:**

```text
::1 - - [29/Dec/2026:12:22:07 +0200] "GET / HTTP/1.1" 200 615 "-" "curl/8.18.0"
::1 - - [29/Dec/2026:12:22:32 +0200] "GET / HTTP/1.1" 200 615 "-" "curl/8.18.0"
```

### Explanation

I used curl to send an HTTP request to Nginx. Then I used `tail -n 20` to read the last 20 lines of the access log.

I used `tail -f` to monitor the log file in real time. I sent new requests from another terminal and saw the new logs appear automatically.

I learned how to read and monitor log files in Linux.

---
