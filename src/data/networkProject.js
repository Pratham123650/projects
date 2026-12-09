const projectId = 'network-packet-analysis'

export const NETWORK_PROJECT = {
  id: projectId,
  instance: 'INSTANCE_03',
  categories: ['Networking', 'Cybersecurity'],
  featured: true,
  type: 'Academic Project — Wayne State University',
  status: 'Completed',
  title: 'Network Protocol & Packet Analysis',
  desc: 'Analyzed TCP, TLS, DNS, QUIC, and SSH in Wireshark using web traffic and a VM-to-VM session in a VirtualBox lab.',
  tags: ['Wireshark', 'TCP/IP', 'TLS 1.3', 'QUIC', 'SSH'],
  technologies: ['Wireshark', 'TCP/IP', 'UDP', 'TLS 1.3', 'DNS', 'SSH', 'QUIC', 'HTTPS', 'Kali Linux', 'Xubuntu', 'VirtualBox'],
  overview: 'I captured traffic on the Kali Linux virtual network interface and compared five traces from browser and SSH sessions. I followed individual flows from connection setup through encryption and termination, then compared selected Wireshark rows with live terminal socket output.',
  goal: 'Identify what packet headers and handshake messages reveal about a session, and distinguish that metadata from encrypted application content.',
  diagram: {
    title: 'VirtualBox network and capture topology',
    heading: 'Network Topology',
    summary: 'Kali browsed external web services through a VirtualBox network. Wireshark captured at Kali’s virtual NIC. For the separate SSH exercise, Xubuntu initiated a connection to Kali over the lab network.',
    initialNode: 'capture-interface',
    route: [
      { id: 'kali', layer: 'Browser and SSH listener', label: 'Kali Linux', kind: 'Web client · SSH endpoint', what: 'Kali initiated the web connections and accepted the incoming SSH session from Xubuntu.' },
      { id: 'capture-interface', layer: 'Capture point', label: 'Virtual NIC', kind: 'Wireshark capture interface', what: 'The virtual Ethernet interface exposed packet headers and supported protocol dissections to Wireshark.' },
      { id: 'virtual-network', layer: 'Virtualization', label: 'VirtualBox Network', kind: 'VM connectivity', what: 'The lab network carried VM-to-VM traffic and provided external connectivity. The report separately tested reachability between Xubuntu and the Windows host.' },
      { id: 'external-web', layer: 'Remote endpoints', label: 'Web Services', kind: 'Best Buy · YouTube · Google', what: 'The captures include TLS exchanges over TCP and separate QUIC exchanges over UDP on port 443.' },
    ],
    groups: [
      { title: 'Lab endpoints and tools', nodes: [
        { id: 'wireshark', layer: 'Analysis', label: 'Wireshark', kind: 'Packet dissections', what: 'I isolated flows and compared addresses, transport ports, connection flags, and negotiation fields.' },
        { id: 'xubuntu', layer: 'VM peer', label: 'Xubuntu', kind: 'SSH initiator', what: 'Xubuntu opened the SSH connection from TCP 54618 to the Kali listener on TCP 22.' },
      ] },
      { title: 'Protocols observed', nodes: [
        { id: 'dns', layer: 'Name resolution', label: 'DNS', kind: 'Queries and replies', what: 'The web captures contain DNS queries and responses. The direct-address SSH capture has no decoded DNS packets.' },
        { id: 'tls', layer: 'Encryption', label: 'TLS 1.3', kind: 'Version and cipher choice', what: 'The Server Hello supported_versions extension identifies the selected version. The separate legacy version field is retained for compatibility.' },
        { id: 'quic', layer: 'UDP transport', label: 'QUIC', kind: 'Embedded TLS handshake', what: 'QUIC carried TLS handshake messages in CRYPTO frames and later carried protected packets. It did not use the TCP three-way handshake.' },
      ] },
    ],
    sequence: {
      title: 'TCP handshake observed in the Best Buy capture',
      steps: [
        { name: 'SYN', direction: 'Kali 54268 → HTTPS 443', detail: 'Frame 226 · Client requests a connection.' },
        { name: 'SYN-ACK', direction: 'HTTPS 443 → Kali 54268', detail: 'Frame 227 · Server acknowledges and synchronizes.' },
        { name: 'ACK', direction: 'Kali 54268 → HTTPS 443', detail: 'Frame 228 · Client acknowledges. TLS follows.' },
      ],
    },
  },
  detailSections: [
    {
      id: 'environment', label: 'Lab setup', title: 'Network Environment',
      items: [
        'Used Kali Linux and Xubuntu guests in VirtualBox. The completed report records the Windows host’s IPv4 address, adapter MAC address, DNS resolver, and TCP and UDP socket listings. The published evidence omits host and network identifiers.',
        'The Xubuntu-to-host ping succeeded, while the host-to-Xubuntu attempt timed out against the guest’s NAT-side address. The test demonstrates asymmetric reachability in this setup, without isolating NAT from firewall behavior.',
        'The Wireshark captures show traffic at Kali’s virtual Ethernet interface. The host’s TCP listener list and UDP endpoint list describe local socket state, independent of remote reachability.',
      ],
    },
    {
      id: 'web-traffic', label: 'Browser sessions', title: 'Web Traffic Analysis',
      items: [
        'Best Buy: the primary TCP flow used client port 54268 and server port 443. Frames 226–228 show SYN, SYN-ACK, and ACK. The Client Hello offered 17 suites across supported versions. The Server Hello selected TLS 1.3 and TLS_AES_256_GCM_SHA384 (0x1302). A separate capture matched the terminal’s established socket on port 45394 to the Wireshark flow on 443.',
        'YouTube: the selected TCP flow on client port 35404 negotiated TLS 1.3 with TLS_AES_128_GCM_SHA256 (0x1301). The capture also shows a QUIC Initial from UDP 42381 to UDP 443 carrying a TLS Client Hello, followed by protected packets. DNS queries and responses for YouTube media hosts appeared during playback.',
        'Google: the selected TCP connection from port 33676 to 443 negotiated TLS 1.3 and 0x1301. A separate flow to the same public service used QUIC over UDP. In the TLS Server Hello, supported_versions (0x0304) identifies TLS 1.3. The legacy_version value of 0x0303 is a compatibility field.',
        'The web traces exposed DNS lookups and selected handshake metadata. Search terms, clicked images, video content, and other encrypted application data were outside what these captures could show.',
      ],
    },
    {
      id: 'ssh-traffic', label: 'Remote shell', title: 'SSH Traffic Analysis',
      items: [
        'For this exercise, Xubuntu was the SSH client and Kali was the SSH server. The TCP handshake used client port 54618 and server port 22. SSH identification banners confirmed SSHv2 before both endpoints sent KEXINIT.',
        'The KEXINIT proposals indicate the OpenSSH hybrid sntrup761/X25519 exchange. Wireshark’s generic Diffie–Hellman label alone cannot identify that algorithm. SSH authenticates the server through a host key and signature, separate from the TLS certificate mechanism.',
        'After New Keys, Wireshark displayed encrypted SSH records. The report describes creating a file and running a date command remotely. The capture shows traffic during the session, while the filename and command contents remain encrypted.',
        'Both sides sent FIN/ACK before the final ACK. The trace contains zero decoded DNS packets, consistent with connecting to Kali by numeric address.',
      ],
    },
  ],
  verification: [
    'Matched the repeat Best Buy capture’s 45394 → 443 port pair with the terminal socket listing and checked the TCP flags on both directions of the opening handshake.',
    'Verified TLS version and cipher selection from Server Hello fields. Confirmed the QUIC flow independently from its UDP ports and CRYPTO frames.',
    'Compared normal FIN/ACK closure on the selected Google flow and a Best Buy API flow with a separate YouTube media TCP flow where an ACK was followed by a server RST/ACK. The reset ended that connection without a two-sided FIN exchange.',
    'Verified the SSH handshake, key negotiation records, encrypted packets, and closing flags from the archived trace. File creation and the date command are described in the report.',
  ],
  evidence: [
    { id: 'tcp-handshake', technology: 'TCP', caption: 'TCP handshake for Best Buy', alt: 'Wireshark shows frames 226 through 228 with SYN, SYN-ACK, and ACK between TCP ports 54268 and 443', description: 'The three frames establish the TCP connection before the TLS Client Hello.' },
    { id: 'tls-client-hello', technology: 'TLS', caption: 'Cipher suites offered by the client', alt: 'Expanded Wireshark Client Hello field shows 17 offered cipher suites', description: 'This cropped list contains the client’s offers, including TLS_AES_256_GCM_SHA384. The selected suite appears in the Server Hello.' },
    { id: 'tls-server-hello', technology: 'TLS 1.3', caption: 'Google Server Hello and version selection', alt: 'Wireshark details show TLS_AES_128_GCM_SHA256, a legacy TLS 1.2 field and a selected TLS 1.3 supported version', description: 'Read the supported_versions extension for the negotiated version. Here it shows TLS 1.3 and the server selected cipher suite 0x1301.' },
    { id: 'tcp-port-comparison', technology: 'TCP', caption: 'Wireshark and terminal port comparison', alt: 'Wireshark rows show TCP port 45394 connecting to 443, with a terminal row showing the same two ports', description: 'Two excerpts from the same report screenshot match the established socket with the packets in the repeat Best Buy capture.' },
    { id: 'youtube-quic', technology: 'QUIC', caption: 'YouTube QUIC and its TLS Client Hello', alt: 'Wireshark excerpts show QUIC Initial and protected packets with a TLS Client Hello inside a CRYPTO frame', description: 'The packet capture identifies this flow as UDP 42381 → 443. The screenshot excerpts show handshake and protected packets with connection IDs removed.' },
    { id: 'tcp-reset', technology: 'TCP', caption: 'YouTube media flow reset', alt: 'Three Wireshark rows show client FIN-ACK, server ACK, and server RST-ACK', description: 'The server reset this separate TCP media connection after acknowledging the client’s FIN.' },
    { id: 'ssh-key-exchange', technology: 'SSH', caption: 'SSH key negotiation and New Keys', alt: 'Wireshark rows show both Key Exchange Init messages, the key exchange reply, and New Keys', description: 'The exchange takes place before protected session records. Algorithm identification comes from the captured proposals, beyond the packet-list label.' },
    { id: 'ssh-encrypted-traffic', technology: 'SSH', caption: 'Encrypted remote session traffic', alt: 'Wireshark packet list labels client and server SSHv2 records as encrypted packets', description: 'The capture reveals packet sizes and directions during the remote session. The command and filename remain inside the encrypted payload.' },
  ].map((item) => ({ ...item, src: '/projects/' + projectId + '/' + item.id + '.webp' })),
}
