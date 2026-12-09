# Linux Administration & Bash Automation

This Wayne State University assignment reads a name and date, writes an input summary, creates raw and numbered device inventories, and copies selected local log files. [patelProject2.sh](patelProject2.sh) is the original academic implementation.

## Directory layout and permissions

The script expects the original Linux lab layout:

```text
/root/scripts/Project2/
  bin/patelProject2.sh    Submitted script
  source/                Development copy in the original assignment
  data/                  Text reports
  logs/                  Copies of local log files
```

The fixed path under `/root` and the permissions on some `/var/log` files mean the original assignment expected root access in a dedicated lab VM. The `data` and `logs` directories must already exist and be writable by the account running the script.

## Inputs and outputs

Enter a first name, last name, and date label such as 05MR26. The script uses the three values in the output filename and stores them in the file.

- `data/<first>-<last>-<date>.txt` contains the three inputs.
- `data/fileDev.txt` contains the `/dev` listing.
- `data/fileDevCount.txt` contains the numbered device listing.
- `logs/` receives copies of top-level regular files from `/var/log` whose names do not end in `gz`.

The current script uses an absolute lab path, expects its directories to exist, and reuses the report filenames. Logs can contain usernames, authentication events, addresses, device identifiers, and system details. Keep collected data in the lab and review any data before sharing.

## Future improvements

- Accept a configurable output directory and create missing directories safely.
- Validate inputs before forming the filename.
- Report read, write, and copy failures.
- Collect an allowlist of diagnostics and minimize retained data.
- Generate reports without root and isolate any log-reading step that requires additional permissions.
