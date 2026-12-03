## Why I built it

I wanted to explore OpenShell and give coding agents a more controlled place to work. I wanted them to edit code and run tools without broad access to my development environment.

I wanted the same basics I would expect in a team environment. That meant explicit permissions, real keys and gateway administration outside the agent workspace, repeatable setup, and documented recovery.

## What I built

I organized the workflow around one checkout per repository inside OpenShell. Codex, VS Code and Jupyter work with the same project files. Real application keys and gateway administration stay on the Mac host. I added configuration examples, startup helpers, operational instructions and recovery procedures.

[![OpenShell workspace: coding agents use a guest checkout; the host retains credentials and administration.](/diagrams/openshell-workspace.svg) Open the diagram at full size](/diagrams/openshell-workspace.svg)

*The local workspace architecture: one checkout per repository inside OpenShell, with credentials and administration kept on the host. Colors indicate the intended access boundaries.*

## What I checked

VS Code opened my files, but its terminal would not start. The `forkpty` error came from two blocked device paths: `/dev/ptmx` and `/dev/pts`. I allowed those paths, backed up my work, recreated the VM and restored the backup. Then I checked that the terminal worked and that my Git history and uncommitted changes were still there.

For Jupyter, I used the taxi notebook as a practical check. All 18 cells ran in the project environment, including model training and local MLflow registration, without changing the notebook source.

I also added tests for startup failures, leftover processes and loading configuration. Those tests use fake services and settings. I checked VS Code and Jupyter in the running workspace.

## Why I think this matters

I see sandboxed development environments becoming an important foundation for coding agents.

> ### Project context
>
> * **Scope:** Local development on an Apple silicon Mac, using native OpenShell 0.1.10
> * **My contribution:** Workflow design, integration, configuration examples, helpers, tests and operational documentation
> * **Examples:** Demo Radar, DemoLogic and Jupyter notebooks
> * **Limits:** The documented boundaries describe the intended design, not a security guarantee. The guide records [tested paths and known limits](https://github.com/roygrssmn/openshell-dev-guide/blob/main/INSTALL.md#known-limits).
