import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity, Box, Cpu, Database, Gauge, HardDrive, Layers3,
  MemoryStick, Network, Play, Server, Square, Pause, RotateCcw,
  Sun, Moon, CheckCircle2, XCircle, ChevronRight, BookOpen,
  ShieldCheck, ArrowRight, Terminal, Trophy, Menu
} from 'lucide-react'

type Question = { question: string; options: string[]; answer: number; explanation: string; topic: string }
type Module = { id: string; title: string; short: string; icon: typeof Cpu; duration: string }

const modules: Module[] = [
  { id: 'overview', title: 'Overview', short: 'Overview', icon: BookOpen, duration: '35 min' },
  { id: 'vm-basics', title: 'Virtual Machine Basics', short: 'VM Basics', icon: Server, duration: '50 min' },
  { id: 'taxonomy', title: 'Taxonomy of Virtual Machines', short: 'Taxonomy', icon: Box, duration: '35 min' },
  { id: 'hypervisor', title: 'Hypervisor', short: 'Hypervisor', icon: Layers3, duration: '45 min' },
  { id: 'key-concepts', title: 'Key Concepts', short: 'Key Concepts', icon: ShieldCheck, duration: '40 min' },
  { id: 'structure', title: 'Virtualization Structure', short: 'Structure', icon: Layers3, duration: '35 min' },
  { id: 'levels', title: 'Implementation Levels', short: 'Levels', icon: Activity, duration: '45 min' },
  { id: 'types', title: 'Virtualization Types', short: 'Types', icon: Cpu, duration: '55 min' },
  { id: 'cpu', title: 'CPU Virtualization', short: 'CPU', icon: Cpu, duration: '50 min' },
  { id: 'memory', title: 'Memory Virtualization', short: 'Memory', icon: MemoryStick, duration: '50 min' },
  { id: 'io', title: 'I/O Device Virtualization', short: 'I/O Devices', icon: Network, duration: '45 min' },
  { id: 'assessment', title: 'Final Assessment', short: 'Assessment', icon: Trophy, duration: '45 min' },
]

function q(question: string, options: string[], answer: number, explanation: string, topic: string): Question {
  return { question, options, answer, explanation, topic }
}

const topicQuestions: Record<string, Question[]> = {
  'vm-basics': [
    q('What is a virtual machine?', ['A physical server with multiple CPUs', 'A software-defined computer with virtual hardware', 'An operating-system kernel only', 'A network switch'], 1, 'A VM runs a guest OS on virtual CPU, memory, storage, and device resources.', 'VM Basics'),
    q('What separates a VM from the host system?', ['The hypervisor and virtual hardware boundary', 'Only a faster CPU', 'The guest BIOS alone', 'A physical network cable'], 0, 'The hypervisor provides isolation and virtual resources between guest and host.', 'VM Basics'),
    q('Which statement best describes VM isolation?', ['Every VM uses the same disk blocks', 'A VM fault is always allowed to crash the host', 'VM state and resources are separated by virtualization controls', 'All VMs share one kernel copy'], 2, 'Isolation limits interference and protects host or peer workloads.', 'VM Basics'),
    q('Where does a guest operating system execute?', ['Only on a physical USB device', 'Inside the VM as guest software', 'Only inside the BIOS', 'Directly as host kernel code'], 1, 'The guest OS runs in the environment presented by the VM.', 'VM Basics'),
    q('Why can many VMs share one physical server?', ['They share and time-multiplex physical resources', 'They execute without using CPU or memory', 'The host removes resource limits', 'Each VM is a separate server chassis'], 0, 'Virtualization partitions and schedules host resources among VMs.', 'VM Basics'),
  ],
  taxonomy: [
    q('A system VM is designed primarily to:', ['Run one Java method', 'Host a complete guest operating system', 'Translate spreadsheet formulas', 'Replace a CPU instruction cache'], 1, 'System VMs emulate a complete environment capable of running a guest OS.', 'Taxonomy'),
    q('A process virtual machine typically:', ['Replaces all physical servers', 'Supplies a runtime for a process or language', 'Runs a different BIOS for every boot', 'Always uses bare-metal hardware'], 1, 'Process VMs provide an execution environment for a program or language runtime.', 'Taxonomy'),
    q('Which is a process VM example?', ['VMware ESXi', 'Microsoft Hyper-V', 'Java Virtual Machine', 'Amazon EC2 bare-metal host'], 2, 'The JVM provides bytecode execution within a process-level runtime.', 'Taxonomy'),
    q('System and process VMs mainly differ in:', ['The color of the VM icon', 'Their execution scope and abstraction level', 'Whether they use a keyboard', 'Their network speed'], 1, 'System VMs emulate systems; process VMs virtualize one process or application model.', 'Taxonomy'),
    q('An emulator that models another CPU architecture is an example of:', ['A process VM or ISA virtualization', 'Physical storage RAID', 'Host-only application installation', 'Hypervisor-independent hardware'], 0, 'Architecture emulation often fits process or ISA-level execution virtualization.', 'Taxonomy'),
  ],
  hypervisor: [
    q('A Type 1 hypervisor runs:', ['Directly on physical hardware', 'Inside Microsoft Word', 'Only in a browser', 'Above the guest OS'], 0, 'Bare-metal hypervisors run directly on host hardware.', 'Hypervisor'),
    q('Which is a Type 2 hypervisor example?', ['Oracle VirtualBox', 'VMware ESXi', 'Microsoft Hyper-V in bare-metal role', 'KVM as a Linux host component'], 0, 'VirtualBox runs as a hosted application on a conventional host OS.', 'Hypervisor'),
    q('What is a hypervisor responsible for?', ['Scheduling CPU and arbitrating resources', 'Writing all application source code', 'Replacing guest storage files', 'Providing electricity'], 0, 'The VMM schedules, manages memory, devices, lifecycle, and isolation.', 'Hypervisor'),
    q('VMware ESXi is classified as:', ['Type 1 bare-metal hypervisor', 'Type 2 hosted hypervisor', 'A process VM', 'A guest application'], 0, 'ESXi is an enterprise bare-metal hypervisor product.', 'Hypervisor'),
    q('A Type 2 hypervisor depends on:', ['A host operating system', 'A special guest disk format only', 'No host resources', 'Direct BIOS access from every guest'], 0, 'Hosted hypervisors operate as services or applications on a host OS.', 'Hypervisor'),
  ],
  'key-concepts': [
    q('Abstraction in virtualization means:', ['Virtual resources hide hardware details', 'VMs share no resources', 'Every guest sees the real disk address', 'All faults are ignored'], 0, 'Virtual hardware presents a simplified, consistent interface.', 'Key Concepts'),
    q('Encapsulation refers to:', ['A VM represented by configuration and disk files', 'A CPU cache line', 'Network cable shielding', 'Guest encryption only'], 0, 'VM state can be stored as encapsulated files or objects.', 'Key Concepts'),
    q('Hardware independence allows:', ['A guest to be moved without depending on host details', 'The host to lose control', 'No storage access', 'Physical devices to disappear'], 0, 'Virtual hardware decouples guests from specific physical devices.', 'Key Concepts'),
    q('Resource sharing is implemented by:', ['Hypervisor scheduling and allocation', 'Deleting other VM processes', 'Giving all resources to one VM', 'Removing isolation'], 0, 'The hypervisor shares CPU, memory, storage, and network resources.', 'Key Concepts'),
    q('Partitioning creates:', ['Independent virtual resource domains', 'One large guest address space only', 'A network protocol', 'A compiler optimization'], 0, 'Partitioning divides one physical system into isolated virtual units.', 'Key Concepts'),
  ],
  structure: [
    q('The lowest layer of the standard virtualization stack is:', ['Physical hardware', 'Guest applications', 'Virtual NIC', 'Guest OS'], 0, 'CPU, memory, disks, and network devices form the physical base.', 'Structure'),
    q('Which layer manages virtual-to-physical resources?', ['Hypervisor / VMM', 'Guest browser', 'Physical keyboard', 'Application compiler'], 0, 'The hypervisor allocates and arbitrates resources.', 'Structure'),
    q('Virtual hardware is presented to:', ['The guest operating system', 'The datacenter power supply', 'Only the physical RAM controller', 'The BIOS of another server'], 0, 'The guest sees virtual devices supplied by the hypervisor.', 'Structure'),
    q('Applications in this stack run:', ['Above the guest operating system', 'Below physical hardware', 'Inside the hypervisor only', 'Outside the guest process model'], 0, 'Applications depend on guest OS APIs and services.', 'Structure'),
    q('Control flow to a privileged guest instruction normally reaches:', ['The hypervisor for handling', 'The application compiler', 'An external display driver', 'The physical network directly'], 0, 'The hypervisor traps or handles privileged operations according to the implementation.', 'Structure'),
  ],
  levels: [
    q('Instruction Set Architecture-level virtualization:', ['Translates or emulates one instruction set for another', 'Partitions by user accounts only', 'Runs no guest instructions', 'Virtualizes network packets only'], 0, 'ISA emulation executes or translates guest instructions.', 'Levels'),
    q('Hardware-level virtualization virtualizes:', ['CPU and physical device interfaces', 'A programming language API only', 'A user-space process model only', 'One HTTP endpoint'], 0, 'Hardware-level implementations virtualize machine resources below the OS.', 'Levels'),
    q('OS-level virtualization commonly creates:', ['Isolated user-space environments or containers', 'A second BIOS on the CPU', 'Guest-specific hardware firmware', 'A new physical processor'], 0, 'Containers share a host kernel while providing isolated environments.', 'Levels'),
    q('Library-level virtualization provides:', ['Virtualized library/API behavior', 'Complete hardware emulation only', 'Bare-metal firmware', 'A physical memory bus'], 0, 'Library support substitutes or translates APIs for portability or isolation.', 'Levels'),
    q('Application-level virtualization:', ['Encapsulates execution of an application or runtime', 'Virtualizes every physical CPU only', 'Always installs a guest OS', 'Requires a separate server chassis'], 0, 'Application-level approaches isolate or package an application runtime.', 'Levels'),
  ],
  types: [
    q('Full virtualization can execute:', ['An unmodified guest OS through trapping or binary translation', 'Only modified guest kernels', 'No operating systems', 'Host applications without a hypervisor'], 0, 'The guest is presented a virtual machine interface without source modification.', 'Types'),
    q('Paravirtualization requires:', ['A guest OS modified to make hypercalls', 'No hypervisor', 'A real physical CPU for every guest', 'Removal of virtual memory'], 0, 'Paravirtual guests communicate directly with the hypervisor through hypercalls.', 'Types'),
    q('Intel VT-x and AMD-V provide:', ['Hardware-assisted CPU virtualization support', 'Only graphics acceleration', 'More guest disk formats', 'Application sandbox APIs'], 0, 'These extensions help a hypervisor run and isolate guest execution modes.', 'Types'),
    q('A hypercall differs from a normal guest system call because:', ['It communicates with the hypervisor', 'It executes only on USB devices', 'It bypasses all virtual memory', 'It is a physical interrupt only'], 0, 'Hypercalls are guest-to-hypervisor service requests in paravirtualized systems.', 'Types'),
    q('Hardware-assisted virtualization typically:', ['Reduces hypervisor traps by using CPU VM modes', 'Does not support memory virtualization', 'Requires guest OS source changes for every product', 'Eliminates the need for scheduling'], 0, 'CPU VM modes help execute guest code while preserving hypervisor control.', 'Types'),
  ],
  cpu: [
    q('A vCPU represents:', ['A virtual processing unit assigned to a VM', 'A physical CPU socket', 'A guest disk partition', 'A memory page'], 0, 'The guest sees vCPUs; the hypervisor schedules them on physical CPUs.', 'CPU'),
    q('CPU overcommitment occurs when:', ['Assigned vCPUs exceed available physical logical CPUs', 'No VM has a vCPU', 'The hypervisor uses no scheduling', 'Every VM is idle'], 0, 'Overcommitment maps more aggregate virtual demand than the host has physical capacity.', 'CPU'),
    q('What does hypervisor CPU scheduling control?', ['How VM execution time is allocated', 'The guest application source', 'The size of disk sectors', 'Physical RAM addresses'], 0, 'Scheduling assigns runnable vCPUs to physical execution resources.', 'CPU'),
    q('CPU contention is likely to:', ['Increase VM latency and reduce throughput', 'Increase host memory instantly', 'Disable virtual networking', 'Convert vCPUs into cores'], 0, 'Unsatisfied CPU demand causes waits and degraded performance.', 'CPU'),
    q('How many host physical cores should execute a VM with 4 vCPUs simultaneously?', ['Four logical execution slots, ideally, for full parallel progress', 'Exactly one core always', 'No cores', 'One core per guest disk'], 0, 'Four vCPUs are parallel abstractions and need compatible physical resources during full load.', 'CPU'),
  ],
  memory: [
    q('Guest physical memory differs from host physical memory because:', ['Guest addresses are mapped to host addresses', 'They are always identical', 'Guest memory has no pages', 'Host memory does not exist'], 0, 'Memory virtualization adds a guest-physical-to-host-physical mapping.', 'Memory'),
    q('Guest virtual memory is managed by:', ['The guest OS and memory-translation hardware', 'The VM disk controller only', 'The guest keyboard', 'The host power supply'], 0, 'The guest OS maps virtual addresses to guest physical addresses.', 'Memory'),
    q('A memory balloon is used to:', ['Allow cooperation for reclaiming guest memory', 'Increase CPU frequency', 'Encrypt network packets', 'Create virtual CPUs'], 0, 'Balloon drivers help the hypervisor reclaim memory from guests.', 'Memory'),
    q('Memory overcommitment can work when:', ['Actual demand leaves reusable host memory', 'Every guest always uses all allocated memory', 'Host has no swap or backing', 'RAM is not virtualized'], 0, 'Overcommitment depends on demand and host reclaim/swap safeguards.', 'Memory'),
    q('Nested page tables/EPT assist:', ['Guest physical to host physical address mapping', 'Network cable routing', 'Guest keyboard input', 'VM clock scheduling only'], 0, 'Second-level address translation reduces software mapping overhead.', 'Memory'),
  ],
  io: [
    q('Device emulation presents:', ['A virtual device implemented through hypervisor code', 'Direct raw physical hardware only', 'No guest-visible interface', 'A CPU instruction cache'], 0, 'Emulation models a compatible virtual device for guest drivers.', 'I/O'),
    q('PCIe device passthrough provides:', ['Direct assignment of a physical device to a VM', 'Shared host networking only', 'Virtual disk encryption', 'Guest CPU scheduling'], 0, 'Passthrough grants a VM direct device access under IOMMU controls.', 'I/O'),
    q('A virtual NIC is:', ['A software network interface presented to a VM', 'A physical Ethernet cable', 'A CPU register', 'A guest memory page'], 0, 'Virtual NICs connect guests to virtual switches or host networking.', 'I/O'),
    q('A virtual disk usually maps to:', ['Host storage objects or files', 'A CPU core', 'The guest BIOS ROM', 'A physical keyboard'], 0, 'Virtual storage uses host files, volumes, or storage networks as backing.', 'I/O'),
    q('Which flow is typical for an emulated I/O operation?', ['VM → virtual device → hypervisor I/O layer → physical device', 'Physical device → guest BIOS only', 'CPU → compiler → VM', 'Disk → CPU firmware → keyboard'], 0, 'Emulated operations cross guest, virtual device, hypervisor, and physical layers.', 'I/O'),
  ],
}

const finalQuestions: Question[] = [
  ...topicQuestions['vm-basics'].slice(0, 3),
  ...topicQuestions.taxonomy.slice(0, 3),
  ...topicQuestions.hypervisor.slice(0, 3),
  ...topicQuestions['key-concepts'].slice(0, 3),
  ...topicQuestions.structure.slice(0, 3),
  ...topicQuestions.levels.slice(0, 3),
  ...topicQuestions.types.slice(0, 3),
  ...topicQuestions.cpu.slice(0, 3),
  ...topicQuestions.memory.slice(0, 3),
  ...topicQuestions.io.slice(0, 3),
]

export default function App() {
  const [active, setActive] = useState('overview')
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem('completedModules') || '[]') as string[])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => localStorage.setItem('completedModules', JSON.stringify(completed)), [completed])
  const progress = Math.round((completed.length / (modules.length - 1)) * 100)

  function navigate(id: string) {
    setActive(id)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function markComplete(id: string) {
    setCompleted(prev => prev.includes(id) ? prev : [...prev, id])
  }

  return (
    <div className="app-shell">
      <div className="watermark watermark-page" aria-label="Content prepared by A. Vanmathi, AP/AIML">
        A. Vanmathi, AP/AIML
      </div>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand" onClick={() => navigate('overview')}>
          <div className="brand-mark"><Layers3 size={21} /></div>
          <div><strong>VirtLab</strong><span>Learning environment</span></div>
        </div>
        <div className="sidebar-credit">A. Vanmathi, AP/AIML</div>
        <nav>
          {modules.map((item, index) => {
            const Icon = item.icon
            return (
              <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}>
                <span className="nav-number">{completed.includes(item.id) ? <CheckCircle2 size={16} /> : String(index).padStart(2, '0')}</span>
                <Icon size={17} />
                <span>{item.short}</span>
              </button>
            )
          })}
        </nav>
        <div className="sidebar-progress">
          <div className="progress-copy"><span>Course progress</span><strong>{progress}%</strong></div>
          <div className="track"><div style={{ width: `${progress}%` }} /></div>
        </div>
      </aside>
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <main>
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="breadcrumb"><span>CS Lab</span><ChevronRight size={14} /><strong>{modules.find(m => m.id === active)?.title}</strong></div>
          <div className="top-actions">
            <div className="status-dot"><span /> Lab ready</div>
            <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <div className="content">
          {active === 'overview' && <Overview navigate={navigate} progress={progress} />}
          {active === 'vm-basics' && <VmBasics />}
          {active === 'taxonomy' && <Taxonomy />}
          {active === 'hypervisor' && <Hypervisor />}
          {active === 'key-concepts' && <KeyConcepts />}
          {active === 'structure' && <Structure />}
          {active === 'levels' && <Levels />}
          {active === 'types' && <Types />}
          {active === 'cpu' && <CpuLab />}
          {active === 'memory' && <MemoryLab />}
          {active === 'io' && <IoLab />}
          {active === 'assessment' && <Assessment final />}
          {active !== 'overview' && active !== 'assessment' && (
            <div className="module-footer">
              <button className="primary" onClick={() => markComplete(active)}><CheckCircle2 size={17} /> Mark module complete</button>
              <button className="secondary" onClick={() => navigate(modules[Math.min(modules.findIndex(m => m.id === active) + 1, modules.length - 1)].id)}>
                Continue <ArrowRight size={17} />
              </button>
            </div>
          )}
          {active !== 'overview' && active !== 'assessment' && <Assessment topic={active} />}
        </div>
      </main>
    </div>
  )
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="section-header"><span>{eyebrow}</span><h1>{title}</h1><p>{text}</p></div>
}

function InfoCards({ items }: { items: { icon?: typeof Cpu; title: string; text: string }[] }) {
  return <div className="info-grid">{items.map(item => {
    const Icon = item.icon
    return <article className="info-card" key={item.title}><div className="info-icon">{Icon ? <Icon size={18} /> : <Box size={18} />}</div><h3>{item.title}</h3><p>{item.text}</p></article>
  })}</div>
}

function Overview({ navigate, progress }: { navigate: (id: string) => void; progress: number }) {
  return <>
    <section className="hero">
      <div className="watermark watermark-hero">A. Vanmathi, AP/AIML</div>
      <div className="hero-copy">
        <div className="eyebrow"><span>UNIT II</span><span>9 hours</span></div>
        <h1>Virtualization <em>Basics</em></h1>
        <p>Learn how physical resources become isolated, portable virtual systems through guided labs and real-time simulations.</p>
        <div className="hero-actions"><button className="primary" onClick={() => navigate('vm-basics')}><Play size={17} /> Start learning</button><button className="secondary" onClick={() => navigate('assessment')}>Take assessment <ChevronRight size={17} /></button></div>
      </div>
      <div className="hero-visual">
        <div className="stack-row top"><div><Terminal size={15} /> Applications</div><div><Terminal size={15} /> Guest OS</div></div>
        <div className="vm-stream">
          {[1,2,3].map(n => <div className="mini-vm" key={n}><Server size={18}/><span>VM {n}</span><div className="pulse-line"/></div>)}
        </div>
        <div className="hypervisor-bar"><Layers3 size={16}/>Hypervisor / VMM</div>
        <div className="hardware-bar"><Cpu size={16}/><span>Physical hardware</span><div className="hardware-meters"><i/><i/><i/></div></div>
      </div>
    </section>
    <section>
      <div className="section-heading"><div><span>COURSE MAP</span><h2>Learning roadmap</h2></div><div className="progress-pill">{progress}% complete</div></div>
      <div className="roadmap">
        {modules.slice(1,11).map((m,i) => {
          const Icon=m.icon
          return <button className="roadmap-card" key={m.id} onClick={()=>navigate(m.id)}><span className="road-num">{String(i+1).padStart(2,'0')}</span><Icon size={20}/><strong>{m.short}</strong><small>{m.duration}</small></button>
        })}
      </div>
    </section>
    <section className="split-section">
      <div><span className="kicker">WHY VIRTUALIZATION?</span><h2>Do more with the hardware you have.</h2><p>Virtualization adds a controlled software layer between applications and physical resources. It enables consolidation, isolation, portability, testing, and efficient cloud infrastructure.</p></div>
      <div className="metric-grid"><div><strong>10</strong><span>learning modules</span></div><div><strong>9</strong><span>syllabus hours</span></div><div><strong>30+</strong><span>assessment items</span></div></div>
    </section>
  </>
}

function Taxonomy() {
  const [selected,setSelected]=useState<'system'|'process'>('system')
  const data={
    system:{title:'System Virtual Machines',purpose:'Execute a complete guest operating system',arch:'Applications → Guest OS → Virtual hardware → Hypervisor',examples:'VMware ESXi guest, Hyper-V VM, VirtualBox VM'},
    process:{title:'Process Virtual Machines',purpose:'Provide an execution runtime for one process or language',arch:'Application → Language runtime / VM → Host OS',examples:'Java JVM, .NET runtime, WebAssembly runtime'}
  }
  const item=data[selected]
  return <>
    <SectionHeader eyebrow="MODULE 03" title="Taxonomy of Virtual Machines" text="Compare complete-system virtual machines with process-level virtual execution environments."/>
    <div className="taxonomy-layout"><div className="taxonomy-tree"><button className={selected==='system'?'selected':''} onClick={()=>setSelected('system')}><strong>System VM</strong><span>Whole system</span></button><div className="tree-line"/><button className={selected==='process'?'selected':''} onClick={()=>setSelected('process')}><strong>Process VM</strong><span>One process/runtime</span></button></div>
    <div className="panel detail-panel"><span className="kicker">SELECTED CATEGORY</span><h2>{item.title}</h2><dl><div><dt>Purpose</dt><dd>{item.purpose}</dd></div><div><dt>Architecture</dt><dd>{item.arch}</dd></div><div><dt>Examples</dt><dd>{item.examples}</dd></div></dl></div></div>
    <div className="comparison-table"><div><strong>System VM</strong><p>Guest OS, virtual hardware, lifecycle and isolation</p></div><div><strong>Process VM</strong><p>Runtime bytecode, API or application abstraction</p></div></div>
  </>
}

function Hypervisor() {
  const [type,setType]=useState<1|2>(1)
  return <>
    <SectionHeader eyebrow="MODULE 04" title="Hypervisor" text="Switch between bare-metal and hosted virtualization architecture and observe the layer changes."/>
    <div className="segmented"><button className={type===1?'active':''} onClick={()=>setType(1)}>Type 1 · Bare metal</button><button className={type===2?'active':''} onClick={()=>setType(2)}>Type 2 · Hosted</button></div>
    <div className="architecture-lab">
      <div className="arch-column"><div className="arch-label">GUEST DOMAINS</div><div className="arch-box guest">VM 1 · Guest OS + Apps</div><div className="arch-box guest">VM 2 · Guest OS + Apps</div></div>
      {type===2&&<div className="arch-arrow">↓</div>}
      <div className={`arch-column hypervisor-stack ${type===1?'bare':'hosted'}`}><div className="arch-label">{type===1?'TYPE 1':'TYPE 2'}</div>{type===2&&<div className="arch-box host">Host Operating System</div>}<div className="arch-box hypervisor">{type===1?'Bare-metal Hypervisor / VMM':'Hosted Hypervisor / VMM'}</div>{type===1&&<div className="arch-box hardware">Physical hardware</div>}{type===2&&<div className="arch-box hardware">Host hardware</div>}</div>
    </div>
    <InfoCards items={[
      {title:type===1?'Type 1 characteristics':'Type 2 characteristics',text:type===1?'Runs directly on hardware; high control and low host application layer overhead.':'Runs on a host OS; convenient for development and desktop use.'},
      {title:'Examples',text:type===1?'VMware ESXi, Microsoft Hyper-V Server, KVM':'Oracle VirtualBox, VMware Workstation'},
      {title:'Responsibilities',text:'CPU scheduling, memory mapping, I/O mediation, VM lifecycle and isolation'},
    ]}/>
  </>
}

function KeyConcepts() {
  const [concept,setConcept]=useState('Isolation')
  const demos:Record<string,{text:string;visual:React.ReactNode}>={
    Isolation:{text:'Separate VM execution environments prevent one guest fault or resource action from directly controlling another.',visual:<div className="isolation-demo"><div><ShieldCheck/>VM A</div><div className="isolation-wall"/><div><ShieldCheck/>VM B</div></div>},
    'Resource sharing':{text:'Multiple guests share finite physical CPU, memory, storage and network capacity through hypervisor scheduling.',visual:<div className="sharing-demo"><div className="resource-core"><Cpu/>8-core pool</div><div className="shared-vms"><span>VM 1 · 2 vCPU</span><span>VM 2 · 2 vCPU</span><span>VM 3 · 4 vCPU</span></div></div>},
    Encapsulation:{text:'VM state is represented by virtual disk, configuration and snapshot objects that can be copied or moved.',visual:<div className="file-demo"><div><Database/>vm-disk.vhdx</div><div><Terminal/>vm-config.xml</div><div><Box/>snapshot.avhdx</div></div>},
    Abstraction:{text:'Guest software sees virtual hardware rather than a vendor-specific physical implementation.',visual:<div className="abstraction-demo"><div>Guest: generic vNIC</div><ArrowRight/><div>Hypervisor</div><ArrowRight/><div>Physical vendor NIC</div></div>},
  }
  return <>
    <SectionHeader eyebrow="MODULE 05" title="Key Concepts" text="Interact with the fundamental principles that make virtual systems usable."/>
    <div className="segmented wrap">{Object.keys(demos).map(k=><button key={k} className={concept===k?'active':''} onClick={()=>setConcept(k)}>{k}</button>)}</div>
    <div className="panel concept-panel"><div><span className="kicker">LIVE DEMONSTRATION</span><h2>{concept}</h2><p>{demos[concept].text}</p></div><div className="concept-visual">{demos[concept].visual}</div></div>
  </>
}

type Vm = { id:number; name:string; os:string; ram:number; cpu:number; status:'Running'|'Stopped'|'Paused' }
function VmBasics() {
  const [vms,setVms]=useState<Vm[]>([
    {id:1,name:'VM-01',os:'Ubuntu 24.04',ram:4,cpu:2,status:'Running'},
    {id:2,name:'VM-02',os:'Windows 11',ram:6,cpu:2,status:'Stopped'},
  ])
  const ram=16,cpu=8
  const allocated=vms.reduce((n,v)=>n+(v.status==='Stopped'?0:v.ram),0)
  const usedCpu=vms.reduce((n,v)=>n+(v.status==='Running'?v.cpu:0),0)
  function add(){setVms(v=>[...v,{id:Date.now(),name:`VM-${String(v.length+1).padStart(2,'0')}`,os:'Ubuntu 24.04',ram:2,cpu:1,status:'Stopped'}])}
  function update(id:number,key:'status'|'ram'|'cpu'|'os',value:Vm['status']|number|string){setVms(v=>v.map(x=>x.id===id?({...x,[key]:value} as Vm):x))}
  return <>
    <SectionHeader eyebrow="MODULE 02" title="Virtual Machine Basics" text="Explore the software-defined computer and manage a simulated set of virtual machines."/>
    <InfoCards items={[
      {icon:Server,title:'Virtual machine',text:'A VM combines virtual CPU, memory, storage, and network interfaces with a guest operating system.'},
      {icon:ShieldCheck,title:'Isolation',text:'VM boundaries reduce faults and resource interference between guest workloads.'},
      {icon:Activity,title:'Resource sharing',text:'The hypervisor multiplexes physical capacity among multiple virtual systems.'},
    ]}/>
    <div className="lab-grid">
      <div className="panel">
        <div className="panel-title"><div><span>RESOURCE POOL</span><h3>Physical server</h3></div><button className="small-button" onClick={add}>+ Create VM</button></div>
        <div className="resource-bars"><div><span><Cpu size={15}/>CPU</span><strong>{Math.min(100,usedCpu/cpu*100).toFixed(0)}%</strong><div className="track"><div style={{width:`${Math.min(100,usedCpu/cpu*100)}%`}}/></div></div><div><span><MemoryStick size={15}/>RAM</span><strong>{allocated}/{ram} GB</strong><div className="track"><div style={{width:`${Math.min(100,allocated/ram*100)}%`}}/></div></div></div>
        <div className="vm-list">{vms.map(vm=><div className={`vm-row ${vm.status.toLowerCase()}`} key={vm.id}><div className="vm-ident"><div className="server-icon"><Server size={20}/></div><div><strong>{vm.name}</strong><span>{vm.status}</span></div></div><select value={vm.os} onChange={e=>update(vm.id,'os',e.target.value)}><option>Ubuntu 24.04</option><option>Windows 11</option><option>Rocky Linux</option></select><label>RAM <input type="range" min="1" max="8" value={vm.ram} onChange={e=>update(vm.id,'ram',Number(e.target.value))}/>{vm.ram} GB</label><label>CPU <input type="range" min="1" max="4" value={vm.cpu} onChange={e=>update(vm.id,'cpu',Number(e.target.value))}/>{vm.cpu}</label><div className="vm-actions">{vm.status==='Running'?<><button title="Pause" onClick={()=>update(vm.id,'status','Paused')}><Pause size={15}/></button><button title="Stop" onClick={()=>update(vm.id,'status','Stopped')}><Square size={14}/></button></>:<><button title="Start" onClick={()=>update(vm.id,'status','Running')}><Play size={15}/></button>{vm.status==='Paused'&&<button title="Restart" onClick={()=>update(vm.id,'status','Running')}><RotateCcw size={15}/></button>}</>}</div></div>)}</div>
      </div>
    </div>
  </>
}

function Structure() {
  const [selected,setSelected]=useState(0)
  const layers=[
    {name:'Applications',text:'Guest programs request OS services and do not manage physical hardware directly.',interaction:'Uses guest OS APIs'},
    {name:'Guest Operating System',text:'Manages processes, guest memory and virtual device drivers inside the VM.',interaction:'Issues privileged operations or drivers through virtual hardware'},
    {name:'Virtual Hardware',text:'Presents virtual CPU, memory, disks and NICs with stable interfaces.',interaction:'Forwards supported requests to the hypervisor'},
    {name:'Hypervisor / VMM',text:'Creates isolation, schedules resources and mediates privileged or device operations.',interaction:'Controls all VM execution and physical access'},
    {name:'Physical Hardware',text:'Provides underlying CPUs, RAM, disks, network and I/O controllers.',interaction:'Executes host instructions and stores data'},
  ]
  return <>
    <SectionHeader eyebrow="MODULE 06" title="Virtualization Structure" text="Select each layer to inspect its responsibility and interaction in the stack."/>
    <div className="structure-layout"><div className="layer-stack">{layers.map((l,i)=><button key={l.name} className={selected===i?'selected':''} onClick={()=>setSelected(i)}><span>{i+1}</span><strong>{l.name}</strong>{i===selected&&<ArrowRight size={16}/>}</button>)}</div><div className="panel detail-panel"><span className="kicker">LAYER {selected+1}</span><h2>{layers[selected].name}</h2><p>{layers[selected].text}</p><div className="interaction-box"><strong>Interacts through</strong><span>{layers[selected].interaction}</span></div></div></div>
  </>
}

function Levels() {
  const levels=[
    {name:'ISA level',how:'Translate or emulate instruction-set operations.',pros:'Can run software for another architecture.',limits:'Translation overhead and fidelity challenges.',example:'Architecture emulator'},
    {name:'Hardware level',how:'Virtualize machine CPU, memory and devices.',pros:'Strong isolation; broad guest support.',limits:'Requires hypervisor overhead and hardware support.',example:'ESXi, Hyper-V, KVM'},
    {name:'Operating System level',how:'Share one host kernel with isolated environments.',pros:'Fast startup and low resource overhead.',limits:'All environments usually share kernel compatibility.',example:'Containers'},
    {name:'Library support level',how:'Intercept or translate application library calls.',pros:'Portable APIs and fine-grained control.',limits:'Depends on supported libraries and runtime behavior.',example:'Compatibility libraries'},
    {name:'Application level',how:'Run an application in a packaged virtual environment.',pros:'Simple deployment and isolation of app dependencies.',limits:'Only virtualizes the application context.',example:'Application runtime/package'},
  ]
  const [selected,setSelected]=useState(0)
  const l=levels[selected]
  return <>
    <SectionHeader eyebrow="MODULE 07" title="Implementation Levels" text="Choose an implementation level; this answers where virtualization is inserted, unlike virtualization type."/>
    <div className="level-tabs">{levels.map((x,i)=><button key={x.name} className={selected===i?'active':''} onClick={()=>setSelected(i)}>{i+1}<span>{x.name}</span></button>)}</div>
    <div className="panel level-detail"><span className="kicker">IMPLEMENTATION FLOW</span><h2>{l.name}</h2><div className="level-flow"><div>Application / Guest</div><ArrowRight/><div>{l.how}</div><ArrowRight/><div>Host / hardware</div></div><div className="three-col"><div><strong>Advantages</strong><p>{l.pros}</p></div><div><strong>Limitations</strong><p>{l.limits}</p></div><div><strong>Example</strong><p>{l.example}</p></div></div></div>
  </>
}

function Types() {
  const [type,setType]=useState<'full'|'para'|'hardware'>('full')
  const data={
    full:{title:'Full Virtualization',body:'The guest OS runs unmodified. The hypervisor intercepts privileged operations using binary translation or equivalent mechanisms.',flow:['Guest OS','Privileged instruction','Trap / translation','Hypervisor','Physical CPU'],guest:'Unmodified guest OS',hardware:'Not strictly guest-modified; hardware assistance often used'},
    para:{title:'Para Virtualization',body:'The guest kernel is modified to communicate directly with the hypervisor through hypercalls instead of executing sensitive operations as physical operations.',flow:['Guest OS','Hypercalls','Hypervisor','Physical CPU'],guest:'Modified guest OS and drivers',hardware:'Does not require the guest to emulate hardware; CPU extensions are optional'},
    hardware:{title:'Hardware Virtualization',body:'CPU virtualization extensions provide root/non-root execution modes so the hypervisor can control guest privileged execution efficiently.',flow:['Guest OS','VM exit','CPU VT-x / AMD-V','Hypervisor','Physical CPU'],guest:'Typically unmodified guest OS',hardware:'Requires Intel VT-x or AMD-V support'},
  }
  const d=data[type]
  return <>
    <SectionHeader eyebrow="MODULE 08" title="Virtualization Types" text="Compare full, paravirtualized and hardware-assisted execution flows."/>
    <div className="segmented">{(['full','para','hardware'] as const).map(k=><button key={k} className={type===k?'active':''} onClick={()=>setType(k)}>{k==='full'?'Full virtualization':k==='para'?'Para virtualization':'Hardware virtualization'}</button>)}</div>
    <div className="panel types-panel"><span className="kicker">EXECUTION FLOW</span><h2>{d.title}</h2><p>{d.body}</p><div className="flow-line">{d.flow.map((x,i)=><div key={x+i}><span>{x}</span>{i<d.flow.length-1&&<ArrowRight/>}</div>)}</div><div className="three-col"><div><strong>Guest OS</strong><p>{d.guest}</p></div><div><strong>Hypervisor dependency</strong><p>{d.hardware}</p></div><div><strong>Key insight</strong><p>{type==='para'?'Hypercalls replace privileged guest assumptions.':type==='hardware'?'Hardware exits switch control into the hypervisor.':'Virtual hardware behavior does not require guest source changes.'}</p></div></div></div>
  </>
}

function CpuLab() {
  const [cores,setCores]=useState(4)
  const [vms,setVms]=useState([{name:'Web VM',vcpus:2},{name:'Database VM',vcpus:3},{name:'Test VM',vcpus:2}])
  const total=vms.reduce((n,v)=>n+v.vcpus,0)
  const load=Math.min(100,Math.round(total/cores*62))
  function add(){setVms(v=>[...v,{name:`VM ${v.length+1}`,vcpus:1}])}
  function change(i:number,value:number){setVms(v=>v.map((x,n)=>n===i?{...x,vcpus:value}:x))}
  return <>
    <SectionHeader eyebrow="MODULE 09" title="CPU Virtualization" text="Allocate virtual CPUs, observe scheduling pressure and test overcommitment."/>
    <div className="lab-grid cpu-lab">
      <div className="panel"><div className="panel-title"><div><span>PHYSICAL POOL</span><h3>CPU Scheduler</h3></div><button className="small-button" onClick={add}>+ VM</button></div>
        <label className="range-control">Physical cores <strong>{cores}</strong><input type="range" min="1" max="8" value={cores} onChange={e=>setCores(+e.target.value)}/></label>
        <div className="core-grid">{Array.from({length:cores}).map((_,i)=><div className="core" key={i}><Cpu size={18}/><span>Core {i+1}</span><div className="core-load" style={{width:`${Math.max(8,load-(i%3)*12)}%`}}/></div>)}</div>
      </div>
      <div className="panel"><div className="panel-title"><div><span>ALLOCATIONS</span><h3>{total} vCPUs / {cores} cores</h3></div><span className={total>cores?'alert':'ok'}>{total>cores?'Overcommitted':'Balanced'}</span></div>
        {vms.map((vm,i)=><div className="allocation-row" key={i}><span>{vm.name}</span><input type="range" min="1" max="4" value={vm.vcpus} onChange={e=>change(i,+e.target.value)}/><strong>{vm.vcpus} vCPU</strong></div>)}
        <div className="utilization"><Gauge/><div><strong>{load}%</strong><span>simulated utilization</span></div></div>
      </div>
    </div>
  </>
}

function MemoryLab() {
  const [alloc,setAlloc]=useState(12)
  const [selected,setSelected]=useState(0)
  const physical=16
  const insufficient=alloc>physical
  const vmNames=['Web VM','Database VM','Test VM']
  return <>
    <SectionHeader eyebrow="MODULE 10" title="Memory Virtualization" text="Illustrate guest virtual, guest physical and host physical address mappings."/>
    <div className="memory-layout">
      <div className="panel"><div className="panel-title"><div><span>ADDRESS SPACE</span><h3>Mapping simulator</h3></div><strong>{alloc}/{physical} GB</strong></div>
        <div className="memory-buttons">{vmNames.map((n,i)=><button className={selected===i?'active':''} key={n} onClick={()=>setSelected(i)}>{n}</button>)}</div>
        <label className="range-control">Allocated to {vmNames[selected]}<strong>{alloc} GB</strong><input type="range" min="1" max="20" value={alloc} onChange={e=>setAlloc(+e.target.value)}/></label>
        <div className="mapping-flow"><div><span>Guest virtual</span><strong>0x{(4096+selected*1024).toString(16).toUpperCase()}</strong></div><ArrowRight/><div><span>Guest physical</span><strong>0x{(2048+selected*512).toString(16).toUpperCase()}</strong></div><ArrowRight/><div><span>Host physical</span><strong>0x{(8192+selected*1024).toString(16).toUpperCase()}</strong></div></div>
      </div>
      <div className="panel"><div className="panel-title"><div><span>HOST MEMORY</span><h3>Physical blocks</h3></div></div><div className="memory-blocks">{Array.from({length:16}).map((_,i)=><div key={i} className={i<Math.min(alloc,16)?'used':'free'}><MemoryStick size={15}/>{i+1}</div>)}</div><div className={insufficient?'memory-warning':'memory-ok'}>{insufficient?'Insufficient host backing: reclaim or reduce allocation':'Host backing available for the current allocation'}</div></div>
    </div>
  </>
}

function IoLab() {
  const [mode,setMode]=useState<'emulation'|'passthrough'>('emulation')
  const [operation,setOperation]=useState('Read virtual disk')
  return <>
    <SectionHeader eyebrow="MODULE 11" title="I/O Device Virtualization" text="Trace virtual disk and network operations through the I/O virtualization layer."/>
    <div className="segmented"><button className={mode==='emulation'?'active':''} onClick={()=>setMode('emulation')}>Device emulation</button><button className={mode==='passthrough'?'active':''} onClick={()=>setMode('passthrough')}>Device passthrough</button></div>
    <div className="panel io-panel"><div className="panel-title"><div><span>I/O CONTROL</span><h3>Select an operation</h3></div></div><div className="io-options">{['Read virtual disk','Write virtual disk','Send network packet','Open shared USB'].map(x=><button key={x} className={operation===x?'active':''} onClick={()=>setOperation(x)}>{x}</button>)}</div>
      <div className="io-flow"><div><Server/><strong>Virtual Machine</strong><span>{operation}</span></div><ArrowRight/><div><HardDrive/><strong>{mode==='emulation'?'Virtual Device':'Direct Device Interface'}</strong><span>{mode==='emulation'?'software model':'IOMMU controlled'}</span></div><ArrowRight/><div><Layers3/><strong>{mode==='emulation'?'Hypervisor I/O Layer':'Device assignment'}</strong><span>{mode==='emulation'?'mediation':'policy bypass'}</span></div><ArrowRight/><div><Cpu/><strong>Physical I/O</strong><span>{operation.includes('network')?'NIC':'disk / controller'}</span></div></div>
      <div className="memory-ok">{mode==='emulation'?'Emulation provides compatibility and sharing, but may add overhead.':'Passthrough gives direct hardware access and can improve performance, but reduces portability and sharing flexibility.'}</div>
    </div>
  </>
}

function Assessment({topic,final=false}:{topic?:string;final?:boolean}) {
  const questions=useMemo(()=>{
    if(final) return finalQuestions
    return topicQuestions[topic||'vm-basics']
  },[topic,final])
  const [index,setIndex]=useState(0)
  const [answers,setAnswers]=useState<(number|null)[]>(()=>questions.map(()=>null))
  const [done,setDone]=useState(false)
  const [review,setReview]=useState(false)
  const q=questions[index]
  const selected=answers[index]
  function choose(i:number){if(selected===null)setAnswers(a=>a.map((x,n)=>n===index?i:x))}
  function reset(){setIndex(0);setAnswers(questions.map(()=>null));setDone(false);setReview(false)}
  const correct=answers.filter((a,i)=>a===questions[i].answer).length
  if(done){
    const pct=Math.round(correct/questions.length*100)
    const wrong=questions.filter((_,i)=>answers[i]!==questions[i].answer)
    const weakTopics=[...new Set(wrong.map(item=>item.topic))]
    return <section className="assessment panel result-panel"><div className="result-ring" style={{'--pct':`${pct}%`} as React.CSSProperties}><strong>{pct}%</strong><span>{pct>=60?'PASS':'TRY AGAIN'}</span></div><div className="result-summary"><span className="kicker">ASSESSMENT RESULTS</span><h2>{final?'Unit Final Assessment':`${modules.find(m=>m.id===topic)?.title} Quiz`}</h2><div className="result-stats"><div><strong>{questions.length}</strong><span>Total</span></div><div><strong className="good">{correct}</strong><span>Correct</span></div><div><strong className="bad">{questions.length-correct}</strong><span>Incorrect</span></div></div><p>{wrong.length?`${wrong.length} answer${wrong.length===1?'':'s'} need improvement. Review these topics: ${weakTopics.join(', ')}`:'Excellent work: no incorrect answers.'}</p><div className="result-actions"><button className="secondary" onClick={()=>setReview(true)}>Review answers</button><button className="primary" onClick={reset}><RotateCcw size={16}/>Retake assessment</button></div></div>
      {review&&<div className="review-list">{questions.map((item,i)=><div className="review-item" key={i}><div className={answers[i]===item.answer?'review-ok':'review-bad'}>{answers[i]===item.answer?<CheckCircle2/>:<XCircle/>}</div><div><strong>{i+1}. {item.question}</strong><p>Your answer: {answers[i]===null?'Not answered':item.options[answers[i]!]}</p><p>Correct answer: {item.options[item.answer]}</p><small>{item.explanation}</small></div></div>)}</div>}
    </section>
  }
  return <section className="assessment">
    <div className="assessment-heading"><div><span>{final?'FINAL ASSESSMENT':`TOPIC ASSESSMENT · ${q.topic.toUpperCase()}`}</span><h2>{final?'Virtualization Basics — Final Check':'Knowledge check'}</h2></div><strong>{index+1} / {questions.length}</strong></div>
    <div className="assessment-track"><div style={{width:`${((index+1)/questions.length)*100}%`}}/></div>
    <div className="panel question-card"><span>QUESTION {String(index+1).padStart(2,'0')}</span><h3>{q.question}</h3><div className="options">{q.options.map((option,i)=><button key={option} className={`${selected!==null&&i===q.answer?'correct':''} ${selected===i&&i!==q.answer?'incorrect':''}`} onClick={()=>choose(i)} disabled={selected!==null}><span>{String.fromCharCode(65+i)}</span>{option}{selected!==null&&i===q.answer&&<CheckCircle2 size={18}/>}</button>)}</div>
      {selected!==null&&<div className={`feedback ${selected===q.answer?'correct-feedback':'wrong-feedback'}`}><strong>{selected===q.answer?'Correct':'Incorrect'}</strong><p>{q.explanation}</p></div>}
      <div className="question-actions"><button className="secondary" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>Previous</button>{index<questions.length-1?<button className="primary" disabled={selected===null} onClick={()=>setIndex(i=>i+1)}>Next question <ChevronRight size={16}/></button>:<button className="primary" disabled={selected===null} onClick={()=>setDone(true)}>View results <Trophy size={16}/></button>}</div>
    </div>
  </section>
}

