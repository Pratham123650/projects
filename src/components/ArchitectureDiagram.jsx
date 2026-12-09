import { useState } from 'react'
import { HOMELAB_DEVICES } from '../data/content.js'

function lookup(id) {
  return HOMELAB_DEVICES.find((device) => device.id === id)
}

function DiagramNode({ node, active, onSelect }) {
  return (
    <button
      type="button"
      className={`arch-node${active ? ' is-active' : ''}`}
      onClick={() => onSelect(node)}
      aria-pressed={active}
      data-cursor="explore"
    >
      <span className="arch-node-top mono">
        <i aria-hidden="true" /> {node.layer}
      </span>
      <strong>{node.label}</strong>
      <span>{node.kind}</span>
    </button>
  )
}

const networkServices = lookup('network-services')
const homeLabDiagram = {
  title: 'Lab topology',
  summary: 'The physical host runs Proxmox VE. The virtual network connects the Ubuntu and Windows Server guests to the lab services.',
  initialNode: 'proxmox',
  route: [
    {
      id: 'physical-host',
      layer: 'HARDWARE',
      label: 'Physical Host',
      kind: 'Lab hardware',
      what: 'The physical system provides the compute resources for the Proxmox VE environment.',
      tech: ['Hardware'],
    },
    { ...lookup('proxmox'), layer: 'HYPERVISOR' },
    {
      id: 'virtual-network',
      layer: 'NETWORK',
      label: 'Virtual Network',
      kind: 'Guest connectivity',
      what: 'The virtual network connects the Ubuntu Linux and Windows Server guests with the lab services they use.',
      tech: ['Network Configuration', 'TCP/IP'],
    },
    { ...lookup('vms'), layer: 'GUESTS' },
  ],
  groups: [
    {
      title: 'Virtual workloads',
      nodes: [
        { ...lookup('windows-server'), id: 'windows-vm', layer: 'GUEST' },
        {
          id: 'ubuntu-vm',
          layer: 'GUEST',
          label: 'Ubuntu VM',
          kind: 'Linux systems lab',
          what: 'Ubuntu Linux virtual machines run inside the Proxmox VE environment.',
          learned: 'Linux administration, virtual machine management, and technical troubleshooting.',
          tech: ['Ubuntu Linux', 'Linux'],
        },
      ],
    },
    {
      title: 'Network / identity services',
      nodes: [
        { ...lookup('directory-services'), layer: 'IDENTITY' },
        { ...networkServices, id: 'dns', layer: 'SERVICE', label: 'DNS', kind: 'Name resolution', tech: ['DNS', 'Windows Server'] },
        { ...networkServices, id: 'dhcp', layer: 'SERVICE', label: 'DHCP', kind: 'Network configuration', tech: ['DHCP', 'Windows Server'] },
      ],
    },
  ],
}

export default function ArchitectureDiagram({ diagram = homeLabDiagram }) {
  const [selected, setSelected] = useState(() =>
    diagram.route.find((node) => node.id === diagram.initialNode) ?? diagram.route[0],
  )

  return (
    <div className="architecture-shell">
      <div className="arch-toolbar mono">
        <span>{diagram.title}</span>
      </div>

      <div className="arch-canvas" role="group" aria-label={diagram.title}>
        <p className="arch-summary">{diagram.summary}</p>
        <div className="arch-route">
          {diagram.route.map((node, index) => (
            <div className="arch-route-step" key={node.id}>
              <DiagramNode node={node} active={selected.id === node.id} onSelect={setSelected} />
              {index < diagram.route.length - 1 && <span className="arch-connector" aria-hidden="true"><i /></span>}
            </div>
          ))}
        </div>

        {diagram.groups?.length > 0 && (
          <>
            <div className="arch-downlink" aria-hidden="true"><i /></div>
            <div className="arch-plane">
              {diagram.groups.map((group) => (
                <div key={group.title}>
                  <span className="arch-plane-label mono">{group.title}</span>
                  <div className={'arch-node-grid' + (group.nodes.length === 3 ? ' arch-node-grid-services' : '')}>
                    {group.nodes.map((node) => (
                      <DiagramNode key={node.id} node={node} active={selected.id === node.id} onSelect={setSelected} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {diagram.sequence && (
          <div className="arch-sequence">
            <h3>{diagram.sequence.title}</h3>
            <ol className="arch-route">
              {diagram.sequence.steps.map((step, index) => (
                <li key={step.name} className="arch-route-step">
                  <div className="arch-node">
                    <span className="arch-node-top mono">{step.name}</span>
                    <strong>{step.direction}</strong>
                    <span>{step.detail}</span>
                  </div>
                  {index < diagram.sequence.steps.length - 1 && (
                    <span className="arch-connector" aria-hidden="true"><i /></span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <div className="arch-inspector" aria-live="polite">
        <div>
          <span className="mono arch-inspector-label">SELECTED NODE</span>
          <h3>{selected.label}</h3>
          <p>{selected.what}</p>
          {selected.learned && <p className="arch-learned"><strong>Operational context:</strong> {selected.learned}</p>}
        </div>
        <div className="arch-inspector-tags">
          {(selected.tech || []).map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
      </div>
    </div>
  )
}
