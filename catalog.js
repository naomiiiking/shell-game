export const levels = [
  { name: 'Beginner', title: 'First steps', detail: 'Core commands and everyday basics', xp: 0 },
  { name: 'Intermediate', title: 'Power user', detail: 'Flags, workflows, and debugging', xp: 100 },
  { name: 'Advanced', title: 'Terminal expert', detail: 'Pipelines, automation, and deployment', xp: 260 },
];

export const tracks = [
  { id: 'mac', name: 'macOS', label: 'Shell & system tools', color: 'rose', icon: 'apple', sources: [['iFixit macOS commands', 'https://www.ifixit.com/Wiki/MacOS_Unix_Commands'], ['Graphite Mac terminal guide', 'https://graphite.com/guides/mac-terminal-commands-cheat-sheet'], ['macOS network commands', 'https://gist.github.com/kassiomaia/72aa083eff265dcee9a48cb735f7e302']] },
  { id: 'linux', name: 'Linux', label: 'Files, pipes & processes', color: 'gold', icon: 'linux', sources: [['GNU Coreutils', 'https://www.gnu.org/software/coreutils/manual/html_node/index.html']] },
  { id: 'git', name: 'Git', label: 'Version control', color: 'peach', icon: 'branch', sources: [['GitHub Git cheat sheet', 'https://education.github.com/git-cheat-sheet-education.pdf']] },
  { id: 'docker', name: 'Docker', label: 'Images & containers', color: 'blue', icon: 'docker', sources: [['Docker CLI cheat sheet', 'https://www.docker.com/resources/cli-cheat-sheet/']] },
  { id: 'uv', name: 'uv', label: 'Python environments & packages', color: 'violet', icon: 'bolt', sources: [['uv CLI reference', 'https://docs.astral.sh/uv/reference/cli/']] },
  { id: 'gcp', name: 'Google Cloud', label: 'Projects & cloud services', color: 'green', icon: 'cloud', sources: [['Google Cloud CLI cheat sheet', 'https://docs.cloud.google.com/sdk/docs/cheatsheet']] },
  { id: 'k8s', name: 'Kubernetes', label: 'Clusters & workloads', color: 'blue', icon: 'kube', sources: [['DevOps Guide commands', 'https://github.com/Tikam02/DevOps-Guide/blob/master/Container-orchestration/kubernetes/kubernetes-commands.md'], ['kubectl quick reference', 'https://kubernetes.io/docs/reference/kubectl/quick-reference/']] },
  { id: 'gh', name: 'GitHub CLI', label: 'Pull requests & Actions', color: 'rose', icon: 'github', sources: [['GitHub CLI manual', 'https://cli.github.com/manual/']] },
  { id: 'python', name: 'Python tooling', label: 'Python, pytest & Jupyter', color: 'gold', icon: 'code', sources: [['Python command line', 'https://docs.python.org/3/using/cmdline.html'], ['pytest usage', 'https://docs.pytest.org/en/stable/how-to/usage.html'], ['Jupyter Notebook', 'https://docs.jupyter.org/en/latest/running.html']] },
];

const lessons = {
mac: String.raw`0¦pwd¦Print the full path of your current working directory.¦Its name stands for “print working directory.”¦current|working|where;directory|folder|path|location
0¦open .¦Open the current directory in Finder.¦On macOS, “.” means the current directory.¦open|show;current|working|here|this;finder
0¦pbcopy < note.txt¦Copy the contents of note.txt to the macOS clipboard with input redirection.¦The command begins with “pb”; use < to read the file.¦copy|send;clipboard|pasteboard;note|file
0¦sw_vers¦Show the macOS product name, version, and build.¦Think “software version,” abbreviated with an underscore.¦macos|os x|operating system;version|build
1¦pbpaste > note.txt¦Write the macOS clipboard contents to note.txt, replacing the file.¦Paste from the system clipboard and redirect stdout.¦clipboard|pasteboard;note|file;write|save|paste|redirect|output
1¦open -a Safari¦Launch Safari by application name.¦The application flag is -a.¦open|start|launch;safari
1¦networksetup -listallhardwareports¦List macOS hardware network ports and their device names.¦Use networksetup with its hardware-port listing option.¦list|show|display;network|hardware;ports?|devices?|interfaces?
1¦ipconfig getifaddr en0¦Print the IPv4 address of interface en0 on macOS.¦Use the getifaddr subcommand.¦ip|ipv4|address;en0
2¦log show --last 1h¦Display the macOS unified log for the past hour.¦Use log show with a time range that ends now.¦log|logs;hour|1h
2¦mdfind -name report.pdf¦Use Spotlight to search for items by the name report.pdf.¦The Spotlight CLI starts with “md.”¦search|find|look;report|filename|name;spotlight|metadata
2¦caffeinate -i -t 1800¦Prevent idle system sleep for 30 minutes on macOS.¦Give caffeinate an idle-sleep flag and a timeout in seconds.¦prevent|stop|keep|disable|inhibit;sleep|awake;30|1800
2¦diskutil info /¦Show detailed disk information for the volume mounted at the root path.¦The disk utility takes an info subcommand followed by /.¦info|information|details;disk|volume;root|startup|mounted`,
linux: String.raw`0¦ls¦List entries in the current directory, excluding hidden ones by default.¦Think “list,” shortened to two letters.¦list|show|display;files|directory|directories|entries|contents|items|folders
0¦cd ..¦Move up one directory to the parent.¦The parent directory is represented by two dots.¦parent|up|above;directory|folder|level
0¦mkdir models¦Create a directory named models.¦Think “make directory.”¦create|make;directory|folder;models
0¦cat notes.txt¦Print the contents of notes.txt to standard output.¦The command is short for “concatenate.”¦print|show|display|read|output;notes|file|contents
0¦ls -a¦List all entries in this directory, including hidden files.¦The flag stands for “all.”¦list|show|display;hidden|dotfiles|all
1¦grep -i error app.log¦Find lines in app.log containing “error” regardless of case.¦Use the case-insensitive flag on grep.¦find|search|match|filter;error;case|capital
1¦du -sh models¦Show the total disk usage of models in human-readable units.¦Combine the summary and human-readable flags.¦size|usage|space;models|directory|folder;total|summary|human
1¦tail -f app.log¦Print the end of app.log and keep watching for new lines.¦The flag stands for “follow.”¦follow|watch|stream|monitor;log|app|file
2¦find . -name "*.py"¦Recursively find entries with names ending in .py from the current directory.¦Quote the wildcard so find receives it.¦find|search|list;py|python;recursive|recursively|current|here|subdirectories
2¦sort labels.txt | uniq -c¦Sort labels.txt and count occurrences of each distinct line with a pipe.¦The second command counts adjacent duplicates after sorting.¦sort;count|frequency;unique|distinct|duplicate|duplicates|each
2¦find . -type f -size +100M¦Find regular files larger than 100 MiB beneath the current directory using GNU find.¦Use -type and a plus sign on the size filter.¦find|search|list;files;larger|over|greater|above|bigger;100
2¦ps -eo pid,comm,%mem --sort=-%mem¦List all processes with PID, command, and memory percentage, highest memory first, using GNU ps.¦Use a negative sort key for descending order.¦process|processes;memory|mem;sort|highest|descending`,
git: String.raw`0¦git status¦Show the branch and the state of tracked and untracked files.¦Ask Git for the working tree status.¦status|state;git|repository|working|files|changes|branch
0¦git init¦Initialize a Git repository in the current directory.¦Use the shortened form of “initialize.”¦init|initialize|initialise|create|start;repo|repository
0¦git add app.py¦Stage app.py for the next commit.¦Add the file to the Git index.¦stage|stages|staging|index;app|file;commit|app
0¦git log¦Show the commit history of the current branch.¦Ask Git for its log.¦log|history|list|show;commit|commits
1¦git diff --staged¦Show the changes staged for the next commit.¦Filter git diff to the staging area.¦diff|changes|differences;staged|index|staging¦git diff --cached
1¦git switch -c feature¦Create and switch to a local branch named feature.¦The switch flag stands for “create.”¦create|new;branch;feature;switch|checkout¦git checkout -b feature
1¦git restore --staged app.py¦Unstage app.py while leaving its working-tree edits intact.¦Use restore on the index instead of the working tree.¦unstage|remove;app|file;stage|staging|index|keep|leaving|app¦git reset -- app.py
1¦git fetch origin¦Download refs and objects from origin without integrating them into your current branch.¦Use the operation that precedes merge in a typical pull.¦fetch|download|retrieve;origin|remote
2¦git rebase -i HEAD~3¦Interactively edit the last three commits on the current branch.¦Use interactive rebase and a relative HEAD reference.¦rebase|edit|rewrite|squash;three|3;interactive|interactively
2¦git bisect start¦Start Git’s binary search for a regression across commits.¦The subcommand name means to divide in two.¦start|begin;bisect|binary|search;bug|regression|commits|search
2¦git worktree add ../review main¦Check out main in a separate linked working tree at ../review.¦Git calls an additional checkout a worktree.¦worktree|working tree|checkout;review;main
2¦git log --oneline --graph --all¦Show a compact commit graph across all refs.¦Combine one-line formatting, graph output, and all refs.¦graph|visual;all;commits|history|log`,
docker: String.raw`0¦docker ps¦List running Docker containers.¦Use Docker’s two-letter process listing command.¦list|show|display;running;containers?¦docker container ls¦docker container list
0¦docker images¦List Docker images stored locally.¦Use the plural name of a container template.¦list|show|display;images?¦docker image ls¦docker image list
0¦docker pull python:3.12¦Download the python:3.12 image from the configured registry.¦The image retrieval verb is the opposite of push.¦pull|download|fetch;python;image
0¦docker run hello-world¦Create and run a container from the hello-world image.¦The Docker verb launches a new container from an image.¦run|launch|start|create;hello.world
1¦docker build -t api:dev .¦Build an image from the current directory and tag it api:dev.¦Use the tag flag and a dot for the build context.¦build;api;tag|dev
1¦docker logs -f api¦Follow the output of the container named api.¦Use the logs subcommand with a follow flag.¦logs?|output;api;follow|stream|watch|tail
1¦docker exec -it api sh¦Open an interactive sh session inside the running api container.¦Execute a process with stdin open and a pseudo-TTY.¦shell|sh;api;interactive|terminal|tty¦docker exec -ti api sh
1¦docker compose up -d¦Start the Compose services in the background.¦Use the detached flag with compose up.¦start|launch|run|up;compose|services;background|detached
2¦docker buildx build --platform linux/amd64 --load -t api:dev .¦Build and tag api:dev for linux/amd64 with Buildx, then load the result locally.¦Specify the platform and use Buildx’s local loading flag.¦build;amd64;load|local;api
2¦docker inspect --format '{{.State.Status}}' api¦Print only the state status of the Docker container named api using a Go template.¦Inspect the container and format its State.Status field.¦status|state;api;container
2¦docker compose up --build api¦Rebuild images before starting the api service with Docker Compose.¦Add a build flag to compose up and name the service.¦build|rebuild;start|launch|run|up;api
2¦docker run --rm -p 8000:80 nginx¦Run nginx, publish container port 80 to host port 8000, and remove the container when it exits.¦Use Docker’s remove-on-exit and publish flags.¦nginx;8000;80;remove|delete|clean`,
uv: String.raw`0¦uv --version¦Print the installed uv version.¦Use the common long version flag.¦version;uv
0¦uv init¦Initialize a uv project in the current directory.¦Use the shortened form of “initialize.”¦create|initialize|initialise|init|start;project
0¦uv venv¦Create a virtual environment with uv using the default path.¦Use Python’s common abbreviation for virtual environment.¦create|make|set up;environment|venv
0¦uv run python app.py¦Run app.py with Python in the uv project environment.¦Use uv run followed by the Python invocation.¦run|execute;app|script
1¦uv add httpx¦Add httpx to the project dependencies and update the environment.¦Use the project command that pairs with uv remove.¦add|install;httpx;dependency|dependencies|project
1¦uv add --dev pytest¦Add pytest to the project's development dependency group.¦Pass the short word for development as a long flag.¦add|install;pytest;dev|development
1¦uv sync --locked¦Sync the project's environment and fail if its lockfile needs to change.¦Use sync with the flag that enforces an up-to-date lockfile.¦sync|install;lock|locked|lockfile;fail|check|require|enforce|without
1¦uv python pin 3.12¦Set the local project's Python version preference to 3.12.¦Use the Python subcommand that writes a version pin.¦pin|set|specify;python;3\.12
2¦uv lock --upgrade-package httpx¦Update the lockfile and allow httpx to upgrade without requesting a general upgrade.¦Use the package-specific upgrade flag on uv lock.¦upgrade|update;httpx;lock|lockfile
2¦uvx --from ruff ruff check .¦Run Ruff's check on the current directory using uvx and explicitly select the ruff package.¦Use uvx’s --from flag before the executable name.¦ruff;check|lint;current|directory|project|files
2¦uv export --format requirements-txt --output-file requirements.txt¦Export the project dependency lock to requirements.txt in requirements format.¦Use export with a format and output file.¦export|write|generate;requirements;lock|dependencies|dependency
2¦uv run --with rich python app.py¦Run app.py with rich available for this run without adding it to project dependencies.¦Use uv run’s temporary dependency flag.¦run|execute;app|script;rich`,
gcp: String.raw`0¦gcloud version¦Show the Google Cloud CLI version and installed components.¦Use the version subcommand.¦version|components;gcloud|cli|sdk¦gcloud --version
0¦gcloud init¦Run the interactive Google Cloud CLI setup wizard.¦Use the shortened form of “initialize.”¦init|setup|set up|configure|initialize|initialise;gcloud|cli|sdk|google
0¦gcloud config list¦Print properties for the active Google Cloud CLI configuration.¦The list command is under config.¦list|show|print;config|configuration|properties
0¦gcloud projects list¦List Google Cloud projects visible to the authenticated account.¦Put the plural resource name before the list verb.¦list|show;projects
1¦gcloud config set project ml-sandbox¦Make ml-sandbox the active default project for gcloud.¦Set the project property under gcloud config.¦set|switch|select|change;project;ml.sandbox
1¦gcloud auth application-default login¦Create local Application Default Credentials using your user account.¦Under auth, use the application-default command group.¦auth|authenticate|login|log in|create|generate;adc|application default;credential|credentials|adc
1¦gcloud storage ls¦List Cloud Storage buckets in the active project.¦Use storage followed by the familiar shell listing verb.¦list|show;bucket|buckets;storage|gcs|cloud
1¦gcloud run services list --region europe-west1¦List Cloud Run services in europe-west1.¦Use the services group under run and specify a region.¦list|show;services;europe.west1
2¦gcloud run deploy api --image gcr.io/ml-sandbox/api --region europe-west1¦Deploy the gcr.io/ml-sandbox/api image to Cloud Run service api in europe-west1.¦Use run deploy with image and region flags.¦deploy;api;europe.west1;image
2¦gcloud logging read "severity>=ERROR" --limit=20¦Read up to 20 Cloud Logging entries at ERROR severity or above.¦Use logging read with a severity filter and a result limit.¦logs|logging|entries;error;20
2¦gcloud builds submit --tag gcr.io/ml-sandbox/api .¦Submit the current directory to Cloud Build and build the image tagged gcr.io/ml-sandbox/api.¦Use builds submit with a tag and the current directory.¦build;api;tag|image;directory|source|submit
2¦gcloud compute instances list --format=json¦List Compute Engine instances as JSON.¦Add the global format flag to the instance listing.¦list|show;instances|vms;json`,
k8s: String.raw`0¦kubectl get pods¦List pods in the current Kubernetes namespace.¦Use kubectl get followed by the resource name.¦list|show;pods
0¦kubectl get namespaces¦List all Kubernetes namespaces.¦Namespaces are themselves a resource type.¦list|show;namespaces¦kubectl get ns
0¦kubectl config current-context¦Show the currently selected kubeconfig context.¦Under config, combine current and context with a hyphen.¦current|active;context
0¦kubectl get nodes¦List the nodes in the connected Kubernetes cluster.¦Use kubectl get with the plural resource name.¦list|show;nodes
1¦kubectl describe pod api¦Show detailed information and events for the pod named api.¦Use the descriptive alternative to get.¦describe|details|events|information;api;pod
1¦kubectl logs -f api¦Stream logs from the api pod.¦The -f flag follows new log output.¦logs|output;api;stream|follow|watch
1¦kubectl apply -f deployment.yaml¦Apply the Kubernetes resources specified in deployment.yaml.¦Use apply with the filename flag.¦apply|create|update;deployment|yaml;resources|manifest|file|deployment
1¦kubectl get pods -A¦List pods across all namespaces.¦The short flag is an uppercase A.¦list|show;pods;all;namespaces¦kubectl get pods --all-namespaces
2¦kubectl port-forward svc/api 8080:80¦Forward local port 8080 to port 80 on the api service.¦Use the port-forward subcommand and the service resource name.¦forward;8080;80;api
2¦kubectl rollout undo deployment/api¦Roll back the api deployment to its previous revision.¦Use rollout with the opposite of redo.¦undo|roll back|rollback|revert;deployment;api
2¦kubectl scale deployment/api --replicas=3¦Set the api deployment's desired replica count to three.¦Use scale and specify the replica count.¦scale|set;api;replicas|copies|pods;3|three
2¦kubectl get pods -o wide¦List pods with extra fields such as pod IP and node.¦Choose the wide output format.¦list|show;pods;wide|extra|node|ip|details`,
gh: String.raw`0¦gh auth status¦Check GitHub CLI authentication status.¦Use the status command under auth.¦auth|login|logged|authentication;status|check|show
0¦gh pr list¦List open pull requests for the current repository.¦Use the list action under pr.¦list|show;pull requests|prs
0¦gh issue list¦List open issues in the current repository.¦Use the singular resource name followed by list.¦list|show;issues
0¦gh repo clone org/project¦Clone the GitHub repository org/project locally using gh.¦Clone is a subcommand in the repo group.¦clone;org|project;repository|repo|project
1¦gh pr checkout 42¦Check out pull request 42 locally.¦The pr command uses the same verb as Git for switching a checkout.¦checkout|check out|switch;42;pull request|pr
1¦gh pr view 42 --web¦Open pull request 42 in the browser.¦Use pr view's web flag.¦open|view;42;browser|web
1¦gh run list¦List recent GitHub Actions workflow runs.¦Workflow run commands are grouped under run.¦list|show;runs|actions|workflows
1¦gh pr create --draft¦Start creating a draft pull request from the current branch.¦Use pr create with a flag for a work-in-progress PR.¦create|open;draft;pr|pull request
2¦gh run watch 123¦Watch GitHub Actions run 123 until it completes.¦Use run with the watch verb.¦watch|monitor|follow;123;run|workflow
2¦gh pr list --state merged --limit 50¦List up to 50 merged pull requests.¦Specify both the state filter and the limit.¦list|show;merged;50;pull requests|prs
2¦gh run view 123 --log-failed¦View logs for failed steps in GitHub Actions run 123.¦Use run view's failed-step log flag.¦view|show|print;fail|failed|failure;123;logs
2¦gh pr checks 42 --watch¦Watch CI checks for pull request 42 until they finish.¦Use the checks command with its watch flag.¦watch|monitor|follow;checks|ci;42`,
python: String.raw`0¦python3 --version¦Print the version of the python3 interpreter.¦Use the standard long version flag.¦version;python¦python3 -V
0¦python3 app.py¦Execute app.py with the python3 interpreter.¦Put the script name directly after the interpreter.¦run|execute;app|script;python|interpreter|app
0¦pytest¦Run the default pytest test discovery and test suite.¦The tool name alone starts a test run.¦run|execute|discover;test|tests|suite¦python3 -m pytest¦python -m pytest
0¦jupyter notebook¦Start the classic Jupyter Notebook server.¦Use jupyter followed by the classic interface name.¦start|launch|run|open;notebook|jupyter
1¦python3 -m venv .venv¦Create a Python virtual environment in the .venv directory using the standard library.¦Run the venv module with Python’s module flag.¦create|make;venv|virtual environment
1¦pytest -k smoke¦Run only pytest tests whose names match the keyword smoke.¦The keyword-expression flag is a single letter.¦test|tests;smoke;filter|match|only|keyword
1¦jupyter notebook --no-browser¦Start Jupyter Notebook without automatically opening a browser.¦Use the long flag that disables browser launch.¦start|run|launch;notebook|jupyter;without|no|disable|skip;browser
1¦python3 -m json.tool payload.json¦Pretty-print payload.json with Python’s standard JSON CLI module.¦Run the json.tool module and pass the filename.¦pretty|format|indent|validate;json;payload|file
2¦pytest --maxfail=2 -q¦Run pytest quietly and stop after two failures.¦Combine the failure limit and the quiet flag.¦quiet|quietly;two|2;failure|failures;stop|limit¦pytest -q --maxfail=2
2¦pytest --durations=5¦Show the five slowest pytest test durations.¦Use pytest’s durations reporting flag.¦slow|slowest|longest|duration|durations;5|five;test|tests|pytest
2¦python3 -m cProfile -s cumulative app.py¦Profile app.py and sort the cProfile report by cumulative time.¦Run cProfile as a module and supply the cumulative sort key.¦profile|profiling;app|script;cumulative
2¦python3 -X importtime app.py¦Run app.py and report Python module import timing.¦Use the interpreter’s -X import-time option.¦run|execute|profile;import|imports;timing|time`,
};

const executableHelp = {
  git: 'Runs Git against the local repository.',
  docker: 'Runs the Docker CLI to manage images, containers, and builds.',
  uv: 'Runs uv to manage Python projects, dependencies, and environments.',
  uvx: 'Runs a Python tool in an isolated environment through uv.',
  gcloud: 'Runs the Google Cloud CLI using the active configuration.',
  kubectl: 'Runs the Kubernetes CLI against the selected kubeconfig context.',
  gh: 'Runs the GitHub CLI for the authenticated account.',
  python3: 'Starts the Python 3 interpreter.',
  jupyter: 'Runs a subcommand from the Jupyter command-line interface.',
};

// Each entry is keyed by the exact lesson command, then lists its parts in order.
const commandBreakdowns = Object.fromEntries(String.raw`pwd¦pwd→Stands for “print working directory.” It prints the full path to the directory this shell is currently in.
open .¦open→Opens a file, directory, or URL with the associated macOS app.¦.→Refers to the current directory. macOS opens directories in Finder.
pbcopy < note.txt¦pbcopy→Copies its standard input to the macOS clipboard.¦<→Tells the shell to use a file as the command’s standard input.¦note.txt→Names the file whose contents are copied.
sw_vers¦sw_vers→Prints macOS product information. With no options, it reports the operating system name, product version, and build version.
pbpaste > note.txt¦pbpaste→Writes the macOS clipboard contents to standard output.¦>→Redirects output to a file, truncating an existing file or creating a new one.¦note.txt→Names the file that receives the clipboard contents.
open -a Safari¦open→Passes an item or application name to macOS.¦-a→Tells open to use a named application. With no file or URL supplied, it launches that app.¦Safari→Names the application to open.
networksetup -listallhardwareports¦networksetup→Inspects and configures macOS network settings.¦-listallhardwareports→Lists hardware port names alongside their device identifiers, such as en0, and their hardware addresses.
ipconfig getifaddr en0¦ipconfig→Queries network interface configuration on macOS.¦getifaddr→Prints the selected interface’s IPv4 address when one is available.¦en0→Selects the interface by its device identifier, which you can look up with networksetup.
log show --last 1h¦log→Provides access to the macOS unified logging system.¦show→Reads stored log entries.¦--last→Limits the query to a time interval ending now.¦1h→Sets the interval to one hour.
mdfind -name report.pdf¦mdfind→Queries the Spotlight metadata index.¦-name→Restricts the search to file names.¦report.pdf→Supplies the name to look for.
caffeinate -i -t 1800¦caffeinate→Creates a macOS power assertion to keep the system awake.¦-i→Prevents idle system sleep.¦-t→Sets how long the assertion lasts, in seconds.¦1800→Keeps the assertion active for 1,800 seconds, or 30 minutes.
diskutil info /¦diskutil→Manages and inspects macOS disks and volumes.¦info→Prints detailed information about the selected disk or volume.¦/→Selects the volume mounted at the filesystem root.
ls¦ls→Lists directory entries. With no arguments it uses the current directory and normally hides names that start with a dot.
cd ..¦cd→Changes the current working directory of the shell.¦..→Refers to the current directory’s parent.
mkdir models¦mkdir→Creates a directory.¦models→Names the new directory. This relative path places it inside the current directory.
cat notes.txt¦cat→Reads files in order and writes their contents to standard output. With one file, it simply prints that file.¦notes.txt→Names the input file in the current directory.
ls -a¦ls→Lists directory entries in the current directory by default.¦-a→Includes names starting with a dot, such as .env, as well as . and ...
grep -i error app.log¦grep→Prints lines that match a pattern.¦-i→Ignores letter case when matching.¦error→Supplies the pattern, so lines containing error or ERROR can match.¦app.log→Names the input file to search.
du -sh models¦du→Measures disk space used by files and directories.¦-s→Summarizes usage as one total for each argument.¦-h→Displays sizes in human-readable units. The two short flags can be written together as -sh.¦models→Selects the directory to measure.
tail -f app.log¦tail→Prints the end of a file, usually the last ten lines.¦-f→Follows the file and prints new data as it arrives.¦app.log→Names the log file to display and follow.
find . -name "*.py"¦find→Walks a directory tree and tests each entry against the filters.¦.→Starts the search in the current directory.¦-name→Matches each entry’s base name against a pattern.¦"*.py"→Matches names ending in .py. Quoting passes the wildcard to find so it can match throughout the tree.
sort labels.txt | uniq -c¦sort→Sorts lines so identical labels become adjacent.¦labels.txt→Supplies the input file to sort.¦|→Sends sort’s standard output into uniq’s standard input.¦uniq→Collapses adjacent identical lines.¦-c→Prefixes each unique line with the number of times it occurred in the sorted input.
find . -type f -size +100M¦find→Searches a directory tree for entries that satisfy the filters.¦.→Starts in the current directory.¦-type→Filters by filesystem entry type.¦f→Selects regular files.¦-size→Applies a file size test.¦+100M→In GNU find, selects sizes larger than 100 MiB. The plus sign means greater than, and M uses MiB units.
ps -eo pid,comm,%mem --sort=-%mem¦ps→Prints a snapshot of running processes.¦-e→Selects all processes.¦-o→Chooses the output columns and can be combined with -e as -eo.¦pid,comm,%mem→Shows the process ID, command name, and percentage of physical memory.¦--sort=-%mem→Sorts by memory percentage. The minus before %mem puts the highest values first.
git status¦status→Shows the current branch and divides working changes into staged, unstaged, and untracked files.
git init¦init→Creates Git’s repository metadata in the current directory so you can start tracking changes there.
git add app.py¦add→Copies the file’s current contents to the staging area for the next commit.¦app.py→Selects the file to stage.
git log¦log→Shows commits reachable from the current branch tip by default, starting with more recent history.
git diff --staged¦diff→Displays changes between two snapshots or states.¦--staged→Compares the staging area with the latest commit so you can review what will go into the next commit.
git switch -c feature¦switch→Changes which branch is checked out.¦-c→Creates a branch before switching to it.¦feature→Names the new branch, which starts at the current commit by default.
git restore --staged app.py¦restore→Restores the specified paths in the working tree or the staging area.¦--staged→Targets the staging area and uses HEAD as the source by default. The working file keeps its edits.¦app.py→Limits the operation to this file.
git fetch origin¦fetch→Downloads objects and updates remote-tracking refs. The current branch and working files stay as they were.¦origin→Names the configured remote to fetch from.
git rebase -i HEAD~3¦rebase→Replays commits after the given base.¦-i→Opens an interactive list where you can reorder, edit, squash, or drop commits.¦HEAD~3→Uses the commit three first-parent steps behind HEAD as the base. In linear history that leaves the last three commits in the edit list.
git bisect start¦bisect→Uses binary search through Git history to locate a change.¦start→Starts the session. Mark commits as good and bad to give Git the endpoints for the search.
git worktree add ../review main¦worktree→Manages multiple working directories linked to one repository.¦add→Creates a linked working directory and checks out the requested branch there.¦../review→Places that working directory alongside the current one.¦main→Selects the branch to check out in the new working tree.
git log --oneline --graph --all¦log→Displays commit history.¦--oneline→Shows each commit on one line with an abbreviated hash and subject.¦--graph→Draws the branch and merge relationships using text.¦--all→Starts the history walk from all refs along with HEAD.
docker ps¦ps→Lists running containers by default. Typical columns include the container ID, image, status, and name.
docker images¦images→Lists images stored locally. Repository, tag, image ID, and size help identify what you have.
docker pull python:3.12¦pull→Downloads an image from a container registry into the local image store.¦python:3.12→Selects the python image repository and its 3.12 tag.
docker run hello-world¦run→Creates and starts a new container, pulling the image if it is missing locally.¦hello-world→Names the image to run. Without an explicit tag, Docker uses latest.
docker build -t api:dev .¦build→Builds a container image using a Dockerfile and a build context.¦-t→Assigns a name and tag to the image.¦api:dev→Names the resulting image api with tag dev.¦.→Makes the current directory the build context.
docker logs -f api¦logs→Reads the standard output and standard error captured from a container.¦-f→Continues to stream new log output.¦api→Names the container whose logs to follow.
docker exec -it api sh¦exec→Starts another process inside a running container.¦-i→Keeps standard input open.¦-t→Allocates a terminal so you can interact with the process. The flags can be combined as -it.¦api→Names the running container.¦sh→Starts a shell inside that container.
docker compose up -d¦compose→Uses the Compose project and its service definitions.¦up→Creates and starts the project’s service containers.¦-d→Runs the containers in the background and returns control to your terminal.
docker buildx build --platform linux/amd64 --load -t api:dev .¦buildx→Runs Docker’s BuildKit-oriented build command group.¦build→Builds an image from the Dockerfile and build context.¦--platform→Sets the target operating system and CPU architecture.¦linux/amd64→Targets Linux on 64-bit x86.¦--load→Loads the single-platform result into the local Docker image store.¦-t→Tags the resulting image.¦api:dev→Uses api as the image name and dev as its tag.¦.→Uses the current directory as the build context.
docker inspect --format '{{.State.Status}}' api¦inspect→Retrieves detailed metadata for a Docker object.¦--format→Uses a Go template to choose the output.¦'{{.State.Status}}'→Extracts the container’s State.Status field. The shell quotes preserve the template as one argument.¦api→Names the container to inspect.
docker compose up --build api¦compose→Loads the services defined by Docker Compose.¦up→Creates and starts the requested service and any required dependencies.¦--build→Builds images before starting containers.¦api→Selects the service named api.
docker run --rm -p 8000:80 nginx¦run→Creates and starts a container from the named image.¦--rm→Removes the container automatically when it exits.¦-p→Publishes a container port on the host.¦8000:80→Maps host port 8000 to container port 80.¦nginx→Names the image that provides the web server.
uv --version¦--version→Prints the installed uv version and exits.
uv init¦init→Creates the files for a new uv project in the current directory, including a pyproject.toml for project metadata and dependencies.
uv venv¦venv→Creates an isolated Python environment. With no path supplied, it creates .venv in the current directory.
uv run python app.py¦run→Runs a command in the uv project environment, syncing the environment as needed.¦python→Starts the Python interpreter in that environment.¦app.py→Names the Python script to execute.
uv add httpx¦add→Adds a project dependency and normally updates the lockfile and project environment.¦httpx→Names the package to add.
uv add --dev pytest¦add→Adds a dependency to the project.¦--dev→Places the dependency in the development dependency group.¦pytest→Names the package to add for running tests.
uv sync --locked¦sync→Installs the packages required by the project into its environment.¦--locked→Requires an existing, up-to-date lockfile. The command fails if the lockfile would need to change.
uv python pin 3.12¦python→Enters uv’s Python version management commands.¦pin→Records a local version preference in .python-version.¦3.12→Requests Python 3.12 while allowing patch versions within that series.
uv lock --upgrade-package httpx¦lock→Resolves dependencies and updates the project’s uv.lock.¦--upgrade-package→Allows a named dependency to upgrade beyond the currently locked version.¦httpx→Selects the dependency eligible for upgrade.
uvx --from ruff ruff check .¦--from→Chooses the package that supplies the executable.¦ruff→Names the package to install for the tool run.¦ruff→Invokes the executable provided by that package.¦check→Runs Ruff’s lint checks.¦.→Targets the current directory.
uv export --format requirements-txt --output-file requirements.txt¦export→Converts the project’s locked dependencies to an external format.¦--format→Selects the export format.¦requirements-txt→Uses the format understood by tools such as pip.¦--output-file→Writes the export to the specified path.¦requirements.txt→Names the destination file.
uv run --with rich python app.py¦run→Runs a command in a uv-managed environment.¦--with→Adds a temporary dependency to the command’s environment for this invocation.¦rich→Names the temporary dependency without editing the project’s declared dependencies.¦python→Invokes the Python interpreter.¦app.py→Names the script to run.
gcloud version¦version→Reports the installed Google Cloud CLI version and the versions of installed components.
gcloud init¦init→Starts an interactive wizard. Choose an account, a configuration, and a default project to use with the CLI.
gcloud config list¦config→Manages persistent Google Cloud CLI settings.¦list→Prints the properties set in the active configuration, such as the account and project.
gcloud projects list¦projects→Selects Google Cloud project management commands.¦list→Shows projects the authenticated account has permission to list.
gcloud config set project ml-sandbox¦config→Works with the active CLI configuration.¦set→Writes a value to a configuration property.¦project→Selects the default project used by subsequent CLI commands.¦ml-sandbox→Supplies the project ID to use.
gcloud auth application-default login¦auth→Groups authentication commands.¦application-default→Targets Application Default Credentials used by client libraries.¦login→Prompts you to sign in and saves credentials that compatible local applications can discover.
gcloud storage ls¦storage→Selects the Cloud Storage commands.¦ls→Lists buckets for the active project when you supply no bucket or object URL.
gcloud run services list --region europe-west1¦run→Selects Cloud Run commands.¦services→Targets deployed Cloud Run services.¦list→Lists services available to the active project and account.¦--region→Restricts the operation to the specified region.¦europe-west1→Selects the europe-west1 Google Cloud region.
gcloud run deploy api --image gcr.io/ml-sandbox/api --region europe-west1¦run→Selects Cloud Run commands.¦deploy→Creates a service or deploys a new revision.¦api→Names the Cloud Run service.¦--image→Chooses the container image to deploy.¦gcr.io/ml-sandbox/api→Supplies the registry image reference.¦--region→Selects the deployment region.¦europe-west1→Places the service in the europe-west1 region.
gcloud logging read "severity>=ERROR" --limit=20¦logging→Selects Cloud Logging commands.¦read→Retrieves log entries that match a filter.¦"severity>=ERROR"→Includes entries at ERROR severity or higher. The quotes keep the filter together and prevent the shell from treating > as redirection.¦--limit=20→Caps the result at 20 entries.
gcloud builds submit --tag gcr.io/ml-sandbox/api .¦builds→Selects Cloud Build commands.¦submit→Submits source to Cloud Build to run a build.¦--tag→Requests a build from the source’s Dockerfile and specifies the image name to push.¦gcr.io/ml-sandbox/api→Names the destination image in the registry.¦.→Submits the current directory as the source.
gcloud compute instances list --format=json¦compute→Selects Compute Engine commands.¦instances→Targets virtual machine instances.¦list→Lists instances visible in the active project.¦--format=json→Outputs the result as JSON for scripts or other tools.
kubectl get pods¦get→Lists resources or fetches an individually named resource.¦pods→Selects pods. Without names or a namespace flag, this lists pods in the current namespace.
kubectl get namespaces¦get→Lists the chosen resource type.¦namespaces→Selects namespaces, which are cluster-scoped resources.
kubectl config current-context¦config→Inspects or changes kubeconfig settings.¦current-context→Prints the name of the active context, which selects a cluster, user, and optionally a namespace.
kubectl get nodes¦get→Lists the chosen resource type.¦nodes→Selects machines registered as nodes in the cluster. Nodes are cluster-scoped.
kubectl describe pod api¦describe→Shows detailed resource information, often including recent related events.¦pod→Selects the Pod resource type.¦api→Names the pod in the current namespace.
kubectl logs -f api¦logs→Retrieves a pod container’s log output.¦-f→Streams new output as it arrives.¦api→Names the pod in the current namespace.
kubectl apply -f deployment.yaml¦apply→Creates or updates resources to match the declared configuration.¦-f→Reads resource definitions from the specified file.¦deployment.yaml→Names the Kubernetes manifest to apply.
kubectl get pods -A¦get→Lists resources of the chosen type.¦pods→Selects the Pod resource type.¦-A→Includes pods in every namespace and adds a namespace column.
kubectl port-forward svc/api 8080:80¦port-forward→Opens a local connection forwarded to a pod. With a service, it selects a pod behind that service.¦svc/api→Selects the service named api.¦8080:80→Listens locally on port 8080 and forwards to service port 80, using its configured target port.
kubectl rollout undo deployment/api¦rollout→Manages workload rollouts and their revision history.¦undo→Reverts to the previous revision by default.¦deployment/api→Selects the deployment named api.
kubectl scale deployment/api --replicas=3¦scale→Sets the desired replica count for a scalable resource.¦deployment/api→Selects the deployment named api.¦--replicas=3→Requests three copies of the workload’s pod.
kubectl get pods -o wide¦get→Lists the chosen resource type.¦pods→Selects pods in the current namespace.¦-o→Chooses the output format.¦wide→Keeps the table and adds columns such as pod IP and assigned node.
gh auth status¦auth→Manages the GitHub CLI’s account authentication.¦status→Checks and reports login and authentication state for configured GitHub hosts.
gh pr list¦pr→Groups pull request commands.¦list→Lists open pull requests for the current repository by default.
gh issue list¦issue→Groups issue commands.¦list→Lists open issues for the current repository by default.
gh repo clone org/project¦repo→Groups repository commands.¦clone→Downloads the repository as a local Git checkout.¦org/project→Identifies the repository owner and repository name on GitHub.
gh pr checkout 42¦pr→Selects pull request commands.¦checkout→Checks out the chosen pull request’s branch locally.¦42→Selects pull request number 42 in the current repository.
gh pr view 42 --web¦pr→Selects pull request commands.¦view→Opens information about a pull request.¦42→Identifies the pull request by number.¦--web→Opens the pull request page in the default browser.
gh run list¦run→Groups commands for individual GitHub Actions workflow runs.¦list→Shows recent runs for the current repository along with their status and conclusion.
gh pr create --draft¦pr→Selects pull request commands.¦create→Starts creating a pull request, typically using the current branch as the source.¦--draft→Creates a draft pull request that can later be marked ready for review.
gh run watch 123¦run→Selects GitHub Actions workflow run commands.¦watch→Displays live progress for a run until it completes.¦123→Selects the workflow run by its run ID.
gh pr list --state merged --limit 50¦pr→Groups pull request commands.¦list→Lists pull requests in the current repository by default.¦--state→Filters pull requests by state.¦merged→Shows only merged pull requests.¦--limit→Caps the number of results to fetch.¦50→Returns up to 50 pull requests.
gh run view 123 --log-failed¦run→Selects workflow run commands.¦view→Displays information from a specific run.¦123→Identifies the workflow run.¦--log-failed→Requests log output for steps that failed.
gh pr checks 42 --watch¦pr→Groups pull request commands.¦checks→Shows the status of checks associated with a pull request.¦42→Selects pull request number 42.¦--watch→Refreshes the check status until the checks finish.
python3 --version¦--version→Prints the interpreter’s version number and exits.
python3 app.py¦app.py→Gives the Python interpreter the path to the script it should run.
pytest¦pytest→Starts test discovery and runs the discovered tests when no filters or paths are supplied.
jupyter notebook¦notebook→Starts the Jupyter Notebook server, which serves the notebook interface in your browser.
python3 -m venv .venv¦-m→Runs a Python module as a command.¦venv→Selects Python’s standard virtual environment module.¦.venv→Names the directory where the environment is created.
pytest -k smoke¦pytest→Discovers and runs Python tests.¦-k→Filters collected tests using a case-insensitive keyword expression.¦smoke→Selects tests with matching names or other matching keywords.
jupyter notebook --no-browser¦notebook→Starts the Jupyter Notebook server.¦--no-browser→Keeps Jupyter from opening a browser automatically. You can open the URL printed by the server.
python3 -m json.tool payload.json¦-m→Runs a Python module as a command.¦json.tool→Validates JSON and prints it with readable indentation.¦payload.json→Supplies the input file.
pytest --maxfail=2 -q¦pytest→Discovers and runs Python tests.¦--maxfail=2→Stops the suite once two failures or errors are reported.¦-q→Reduces the output to a quieter summary.
pytest --durations=5¦pytest→Runs the project’s tests.¦--durations=5→Reports up to five slowest measured phases, such as setup, test execution, or teardown.
python3 -m cProfile -s cumulative app.py¦-m→Runs a Python module as a command.¦cProfile→Measures how often functions run and how much time they spend executing.¦-s→Sets the sort key for the profiler output.¦cumulative→Sorts by total time in each function, including time spent in functions it calls.¦app.py→Names the script to profile.
python3 -X importtime app.py¦-X→Passes an implementation-specific option to the CPython interpreter.¦importtime→Reports self and cumulative time for module imports.¦app.py→Runs this script while the interpreter reports import timings.`.split('\n').map(line => {
  const [command, ...fragments] = line.split('¦');
  const executable = command.split(' ', 1)[0];
  const parts = fragments.map(fragment => fragment.split('→'));
  if (Object.hasOwn(executableHelp, executable)) parts.unshift([executable, executableHelp[executable]]);
  return [command, parts];
}));

export const commands = tracks.flatMap(track => lessons[track.id].split('\n').map((line, index) => {
  const [level, command, prompt, hint, concepts, ...aliases] = line.split('¦');
  return { id: `${track.id}-${index}`, track: track.id, level: Number(level), command, prompt, hint, concepts, aliases, breakdown: commandBreakdowns[command] };
}));
