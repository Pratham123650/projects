const academicType = 'Academic Project — Wayne State University'

function screenshots(projectId, items) {
  return items.map((item) => ({
    ...item,
    src: '/projects/' + projectId + '/' + item.id + '.png',
  }))
}

export const HARDENING_PROJECT = {
  id: 'linux-server-hardening',
  instance: 'INSTANCE_01',
  categories: ['Cybersecurity', 'Systems Administration'],
  featured: true,
  type: academicType,
  status: 'Completed',
  title: 'Linux Server Hardening & Security',
  desc: 'Hardened a Xubuntu server and Apache in a two-VM lab, then checked how the controls behaved from the server and a Kali Linux client.',
  tags: ['Linux', 'Apache2', 'Firewalld', 'Fail2ban', 'ModSecurity'],
  technologies: ['Xubuntu', 'Kali Linux', 'OpenSSH', 'Apache2', 'Firewalld', 'Fail2ban', 'Lynis', 'ClamAV', 'OpenVAS / Greenbone', 'ModSecurity', 'OWASP Core Rule Set'],
  overview: 'I configured access controls, auditing, malware scanning, and request filtering on a Xubuntu server. From Kali Linux, I checked how SSH and Apache responded to allowed and disallowed requests.',
  goal: 'Reduce unnecessary access to the Linux and Apache lab server and verify the behavior of the controls I configured.',
  diagram: {
    title: 'Hardened lab topology',
    summary: 'The Kali client reaches the Xubuntu server through Firewalld. SSH and Apache run on the server, with ModSecurity inspecting Apache requests and separate tools auditing the host.',
    initialNode: 'firewall',
    route: [
      { id: 'client', layer: 'Client', label: 'Kali Linux', kind: 'Remote verification', what: 'Used the client VM to check SSH access and HTTP responses over the lab network.' },
      { id: 'firewall', layer: 'Network', label: 'Firewalld', kind: 'Traffic policy', what: 'Checked the active zone, enabled services, and outbound rules on the server.' },
      { id: 'server', layer: 'Host', label: 'Xubuntu', kind: 'Linux server', what: 'Hosted OpenSSH, Apache, and the lab security tools. I reviewed listening sockets separately from the firewall policy.' },
      { id: 'apache', layer: 'Web', label: 'Apache2', kind: 'HTTP controls', what: 'Apache handled HTTP requests, applied method restrictions and response headers, and passed requests through its ModSecurity module.' },
    ],
    groups: [
      { title: 'Access and request controls', nodes: [
        { id: 'ssh', layer: 'Remote access', label: 'OpenSSH', kind: 'Key authentication', what: 'Verified a key-based sign-in for the administrative account and observed a password-only attempt being rejected.' },
        { id: 'fail2ban', layer: 'SSH monitoring', label: 'Fail2ban', kind: 'Active sshd jail', what: 'The jail reported that it was active, with zero bans at the time of capture.' },
        { id: 'modsecurity', layer: 'Apache module', label: 'ModSecurity', kind: 'Filtering and audit', what: 'The audit output recorded an intercepted test request, and the client received a 403 response.' },
      ] },
      { title: 'Host auditing and scanning', nodes: [
        { id: 'lynis', layer: 'Audit', label: 'Lynis', kind: 'Host audit', what: 'Ran the host audit and reviewed its configuration findings and summary.' },
        { id: 'clamav', layer: 'Malware scanning', label: 'ClamAV', kind: 'Scoped scan', what: 'The captured scan summary covers 85 files.' },
        { id: 'openvas', layer: 'Scanner setup', label: 'OpenVAS', kind: 'Readiness check', what: 'The Greenbone setup check verified scanner components and services and reported warnings for follow-up.' },
      ] },
    ],
  },
  implementation: [
    'Created a non-root administrative account and set up SSH keys and permissions. Configured password-quality requirements, locked the root password, set a non-login shell, and ran the package upgrade command.',
    'Reviewed listening ports and startup services, disabled unnecessary services, and replaced UFW with Firewalld. Configured and inspected the Fail2ban SSH jail.',
    'Ran a Lynis host audit and a ClamAV scan. Installed OpenVAS and checked Greenbone component readiness.',
    'Reduced Apache version disclosure, disabled directory listing, restricted configuration-file access and .htaccess overrides, and disabled server-side includes.',
    'Restricted request methods, disabled TRACE, and set the Apache connection timeout. Set HttpOnly and Secure on a test cookie and checked the frame restrictions sent in the response headers.',
    'Enabled the ModSecurity rule engine and audit logging, then checked an intercepted request against the response and audit output.',
  ],
  security: [
    'The Greenbone readiness check reported warnings, including an empty Greenbone password policy. The evidence covers setup verification only.',
    'The historical X-XSS-Protection header appears in the lab configuration. The framing controls were delivered through CSP frame-ancestors and X-Frame-Options.',
    'The enabled firewall services and local listening sockets are separate checks. A listening process alone does not demonstrate reachability from the client.',
  ],
  verification: [
    'The Kali client showed an administrative key-based login and a password-only login attempt that returned a public-key denial. A separate attempt at remote root login was denied.',
    'The Firewalld status output listed the zone and policies. Fail2ban showed an active sshd jail with zero bans at the time of capture.',
    'Apache returned HTTP 200 for GET, 403 for DELETE, and 405 for TRACE in the recorded method checks.',
    'The ModSecurity check produced a 403 response and an audit entry marked Intercepted. The ClamAV summary reported zero infected files in the captured 85-file scan.',
  ],
  evidence: screenshots('linux-server-hardening', [
    { id: 'lynis-audit', technology: 'Lynis', caption: 'Host audit summary', alt: 'Lynis summary showing a hardening index of 66 and 268 tests performed', description: 'The audit recorded 268 checks and detected a firewall and malware scanner.' },
    { id: 'fail2ban-ssh-jail', technology: 'Fail2ban', caption: 'Active SSH jail', alt: 'Fail2ban status listing the active sshd jail and zero bans', description: 'The status output confirms the jail was loaded and listening for SSH events.' },
    { id: 'ssh-authentication', technology: 'OpenSSH', caption: 'SSH authentication from Kali', alt: 'Terminal shows a public-key-required denial for a password-only attempt and a separate connection reaching a shell prompt', description: 'A password-only attempt was rejected. A separate key-based administrative connection reached a shell prompt.' },
    { id: 'firewall-status', technology: 'Firewalld', caption: 'Firewall zone and rules', alt: 'Firewalld status showing a running public zone, allowed services, and outbound rules', description: 'Shows the active zone, HTTP, HTTPS and SSH services, and the configured outbound policy.' },
    { id: 'http-methods', technology: 'Apache2', caption: 'GET and DELETE response comparison', alt: 'Apache returns 200 OK for a GET request and 403 Forbidden for a DELETE request', description: 'The two responses show how Apache handled the tested allowed and disallowed methods.' },
    { id: 'trace-rejected', technology: 'Apache2', caption: 'TRACE rejected by Apache', alt: 'Client terminal displays a 405 Method Not Allowed response for TRACE', description: 'The client received 405 Method Not Allowed after TRACE was disabled.' },
    { id: 'modsecurity-audit', technology: 'ModSecurity', caption: 'Request interception recorded', alt: 'Apache shows a 403 response and the ModSecurity audit excerpt shows Action Intercepted and Engine-Mode Enabled', description: 'The audit output records an interception alongside the server’s 403 response.' },
  ]),
}

export const WEB_SERVER_PROJECT = {
  id: 'linux-web-server',
  instance: 'INSTANCE_04',
  categories: ['Systems Administration'],
  type: academicType,
  status: 'Completed',
  title: 'Secure Linux Web Server Deployment',
  desc: 'Deployed Apache, PHP, MySQL, and phpMyAdmin on Xubuntu, and verified HTTPS client access, service accounts, and database access controls.',
  tags: ['Linux', 'Apache2', 'PHP', 'MySQL', 'TLS'],
  technologies: ['Xubuntu', 'Kali Linux', 'Apache2', 'PHP', 'phpMyAdmin', 'MySQL', 'TLS', 'sudo'],
  overview: 'I configured a LAMP stack on Xubuntu and used a Kali Linux browser to reach phpMyAdmin over HTTPS. I checked the Apache and MySQL listeners, Apache worker processes, and the application database account’s grants.',
  goal: 'Deploy the web and database services with separate accounts, document where each service accepts connections, and verify access from a second VM.',
  diagram: {
    title: 'LAMP service path',
    summary: 'The Kali browser connects to Apache over HTTPS. PHP runs phpMyAdmin through Apache, and phpMyAdmin connects to MySQL over a local Unix socket.',
    route: [
      { id: 'kali', layer: 'Client', label: 'Kali Linux', kind: 'HTTPS browser', what: 'The remote browser screenshot shows a loaded phpMyAdmin dashboard over HTTPS.' },
      { id: 'apache', layer: 'Web', label: 'Apache2', kind: 'TLS virtual host', what: 'The archived virtual host enables TLS and references server-side certificate and key files.' },
      { id: 'php', layer: 'Application', label: 'PHP / phpMyAdmin', kind: 'Database interface', what: 'Apache loads PHP and exposes the phpMyAdmin application. The application uses a local database connection.' },
      { id: 'database', layer: 'Data', label: 'MySQL', kind: 'Local access', what: 'The listener capture shows loopback sockets. The phpMyAdmin dashboard identifies a Unix socket connection.' },
    ],
  },
  implementation: [
    'Enabled Apache’s HTTPS virtual host, configured HTTP and HTTPS listeners, and checked that worker processes ran under a custom service account.',
    'Loaded PHP 8.3 in Apache and configured phpMyAdmin. Accessed the dashboard from Kali against the Xubuntu server.',
    'Created a local MySQL application account with explicit SELECT, INSERT, UPDATE, and DELETE grants. The grant in the capture applies across schemas.',
    'The follow-on hardening report also shows a separate service-management account with sudo entries for starting Apache and MySQL.',
  ],
  security: [
    'The assignment called for a self-signed certificate. The archive verifies TLS configuration and local certificate file references, and the client screenshot shows HTTPS access. Certificate issuer and trust were outside the captured verification.',
    'The database grant was narrower by operation but broad by schema. Restricting it to the application’s schema would be a sensible next step.',
  ],
  verification: [
    'Apache listened on ports 80 and 443. MySQL’s TCP listeners were bound to loopback, and phpMyAdmin reported a local Unix socket connection.',
    'The Apache process listing showed a privileged parent and worker processes under the custom account. The MySQL grant output showed the permissions assigned to the local application account.',
  ],
  excerpts: [
    {
      title: 'Apache listener and TLS virtual host',
      language: 'Apache configuration',
      description: 'Selected lines from ports.conf and the enabled HTTPS virtual host. Private file paths and the lab hostname are omitted.',
      code: 'Listen 80\n<IfModule ssl_module>\n    Listen 443\n</IfModule>\n\n<VirtualHost *:443>\n    DocumentRoot /var/www/html\n    SSLEngine on\n    # Local certificate and key directives omitted\n</VirtualHost>',
    },
    {
      title: 'phpMyAdmin directory access',
      language: 'Apache configuration',
      description: 'Selected access rules from the enabled phpMyAdmin configuration.',
      code: 'Alias /phpmyadmin /usr/share/phpmyadmin\n\n<Directory /usr/share/phpmyadmin/templates>\n    Require all denied\n</Directory>\n<Directory /usr/share/phpmyadmin/libraries>\n    Require all denied\n</Directory>',
    },
  ],
  evidence: screenshots('linux-web-server', [
    { id: 'phpmyadmin-client', technology: 'phpMyAdmin', caption: 'Remote dashboard over HTTPS', alt: 'Kali browser shows the phpMyAdmin dashboard, with the URL and account redacted', description: 'The browser reached Apache over HTTPS while phpMyAdmin connected to MySQL through a local Unix socket.' },
    { id: 'apache-listeners', technology: 'Apache2', caption: 'HTTP and HTTPS listeners', alt: 'Socket output shows Apache listening on TCP ports 443 and 80', description: 'The runtime socket listing confirms that both web listeners were present.' },
    { id: 'mysql-listeners', technology: 'MySQL', caption: 'MySQL bound to loopback', alt: 'Socket output shows MySQL listening on the standard local loopback address', description: 'MySQL listened locally, while the remote client reached the database interface through Apache.' },
    { id: 'mysql-grants', technology: 'MySQL', caption: 'Application account grants', alt: 'MySQL shows SELECT, INSERT, UPDATE and DELETE grants with global scope and the account redacted', description: 'The account had four data operations granted across schemas.' },
  ]),
}

export const BASH_PROJECT = {
  id: 'linux-bash-automation',
  instance: 'INSTANCE_05',
  categories: ['Automation', 'Scripting'],
  type: academicType,
  status: 'Completed',
  title: 'Linux Administration & Bash Automation',
  desc: 'Wrote a Bash script that saves user inputs, enumerates and numbers device entries, and collects selected local logs into a lab project directory.',
  tags: ['Bash', 'Linux', 'Shell Scripting'],
  technologies: ['Bash', 'Linux', 'Shell Scripting', 'find'],
  overview: 'I wrote a Bash script that combines an interactive input record, device inventory, and local log collection. The archive contains the original script and the files it generated in the lab.',
  goal: 'Organize a repeatable administrative collection task into inputs, processing steps, and separate report and log directories.',
  diagram: {
    title: 'Bash collection workflow',
    heading: 'Workflow',
    summary: 'The script writes the prompted values to a dated record, builds a raw and numbered device inventory, then copies matching local log files into the project logs directory.',
    route: [
      { id: 'inputs', layer: 'Input', label: 'Name and date', kind: 'Interactive prompts', what: 'Bash read stores the first name, last name, and date string in separate variables.' },
      { id: 'summary', layer: 'Report', label: 'Input summary', kind: 'Dated text file', what: 'The variables form the output filename. The script writes one record and appends the other two lines in the data directory.' },
      { id: 'devices', layer: 'Inventory', label: '/dev listing', kind: 'Numbered report', what: 'The script writes a device listing to fileDev.txt and reads it line by line with a while loop and an incrementing counter.' },
      { id: 'logs', layer: 'Collection', label: 'Local log files', kind: 'Filtered copy', what: 'The find command copies top-level regular files from /var/log and skips names ending in gz.' },
    ],
  },
  implementation: [
    'Stored prompted inputs in firstName, lastName, and myDate. Used redirection to create the named data file and append the remaining fields.',
    'Used the assignment’s bin, source, data, and logs layout. The script assumes those directories already exist.',
    'Listed /dev into fileDev.txt, cleared the previous numbered report, and looped through the listing to write fileDevCount.txt.',
    'Filtered /var/log to top-level regular files and excluded names ending in gz before copying into the logs directory.',
  ],
  verification: [
    'Both archived copies of the script match. The submitted data directory contains the input summary, raw inventory, and numbered inventory.',
    'The archived output includes local log copies. The portfolio includes the script and a code preview, with generated records and log files kept private.',
  ],
  lessons: [
    'Make the output directory configurable and create missing directories before collecting data.',
    'Validate input used in filenames and handle read, write, and copy failures explicitly.',
    'Use an allowlist for log sources and run the report generation without root. Grant additional access only for the specific diagnostic files that need it.',
  ],
  excerpts: [
    {
      title: 'Numbering the device inventory',
      language: 'Bash',
      description: 'Excerpt from the original assignment. The download contains the original script for review and expects the original lab directory layout.',
      code: [
        'ls /dev > "$projectDirectory/data/fileDev.txt"',
        'lineCount="$projectDirectory/data/fileDevCount.txt"',
        '> "$lineCount"',
        'count=1',
        '',
        'while read line',
        'do',
        '    echo "$count: $line" >> "$lineCount"',
        '    count=$((count + 1))',
        'done < "$projectDirectory/data/fileDev.txt"',
      ].join('\n'),
      download: { href: '/projects/linux-bash-automation/patelProject2.sh', label: 'Download original academic script' },
    },
  ],
  documentation: { href: '/projects/linux-bash-automation/README.md', label: 'Read the Bash project README' },
}
