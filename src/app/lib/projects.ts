import { Project } from './types'

export const projects: Project[] = [
  {
    title: "Operation Lost and Found",
    date: "November 2026 | ESP32, Raspberry Pi, Python, OpenCV, Arduino, TAK",
    sortDate: "2026-11",
    size: "lg",
    description: `A search-and-rescue system built in 26 hours at the Code Metal Forge 2026 hackathon. Cheap
    acoustic sensor nodes, about $15 each, are dropped onto a collapsed building, where they mesh over ESP-NOW
    with no router or internet and listen for trapped survivors: tapping, voices and nearby phones. Each node
    processes its own audio and sends only small event packets. A downward camera stitches a live map of the
    floor and records where each node landed, and a Raspberry Pi field box fuses every node's readings into
    an evidence heatmap. The result appears as a "look here" marker in TAK, the map software responders
    already use. The drone that carries the camera and drops the nodes was designed as a concept; for the
    demo, the camera was carried by hand.`,
    imageUrl: "/images/Lost and Found/drone-concept.jpg",
    images: [
      "/images/Lost and Found/ops-dashboard.jpg",
      "/images/Lost and Found/wintak-overlay.jpg",
      "/images/Lost and Found/heatmap.jpg",
      "/images/Lost and Found/hardware.jpg",
      "/images/Lost and Found/system-overview.png",
      "/images/Lost and Found/drone-exploded.jpg"
    ],
    videoUrl: "/videos/lost-and-found-mosaic.mp4",
    videoPoster: "/images/Lost and Found/mosaic-poster.jpg",
    links: [
      { label: "Slides", url: "https://canva.link/wfmanuplspyfn6p", isGithub: false },
      { label: "GitHub", url: "https://github.com/CodeMetalForge-Hackathon/Team-10-Operation-Lost-and-Found/tree/main", isGithub: true }
    ],
    tags: {
      technologies: ["ESP32", "ESP-NOW", "Raspberry Pi", "Python", "OpenCV", "Arduino", "TAK", "CadQuery"],
      categories: ["Software", "Electronics", "Robotics"]
    },
    discipline: "Computer Science"
  },
  {
    title: "Space Invaders Tabletop Game",
    date: "November 2026 | CircuitPython, KB2040, Stepper Motor, Laser Cutting",
    sortDate: "2026-11",
    size: "lg",
    description: `A tabletop Space Invaders game for ME30. Invaders fall down a 3 × 8 LED matrix,
    and you shoot back by driving a stepper-powered carriage along a rail with two arcade buttons:
    moving the carriage under a column fires up that column. A spring wire on the carriage bridges
    copper pads at each column, and the pads and limit switches share one analog pin through a
    resistor ladder, so the game board can tell where the carriage is from a single voltage. A second
    KB2040 drives a 1.3" OLED over a UART link, showing the score, lives, and win and game-over
    animations. The enclosure is laser-cut 3 mm plywood with finger joints, and the deck lifts off as
    a lid with all of the electronics attached.`,
    imageUrl: "/images/Space Invaders/schematic.png",
    images: [
      "/images/Space Invaders/game.jpg",
      "/images/Space Invaders/game-open.jpg"
    ],
    videoUrl: "/videos/space-invaders.mp4",
    videoPoster: "/images/Space Invaders/video-poster.jpg",
    tags: {
      technologies: ["CircuitPython", "KB2040", "Stepper Motor", "L298N", "OLED", "Laser Cutting"],
      categories: ["Electronics", "Game Development", "Manufacturing"]
    },
    featured: true,
    discipline: "Mechanical Engineering"
  },
  {
    title: "OWUI Agent - OpenUI Plugin",
    date: "October 2026 - Present | TypeScript, VS Code API, Open WebUI",
    sortDate: "2026-10",
    size: "xl",
    description: `A coding agent for VS Code that talks only to your own Open WebUI server, so the code
    and the models stay on infrastructure you control. It plans, reads and edits files, runs commands and
    tests, and fixes its own mistakes, while asking before anything risky. Four permission modes range from
    read-only planning to auto-accepting edits with a review of every changed file at the end, and every
    change can be shown as a diff to apply or deny. All network traffic passes through one module that
    refuses any other host, and the API key is kept in the operating system's keychain. It also supports
    project memory and skills, automatic context compaction, an opt-in local browser for testing dev
    servers, and private web search through SearXNG. The extension is published on Open VSX and the
    VS Code Marketplace, and CI runs the tests on Windows, macOS and Linux.`,
    imageUrl: "/images/OWUI Agent/plan.png",
    images: [
      "/images/OWUI Agent/approve.png",
      "/images/OWUI Agent/summary.png"
    ],
    links: [
      { label: "Open VSX", url: "https://open-vsx.org/extension/iliketocode2/owui-agent", isGithub: false },
      { label: "VS Code Marketplace", url: "https://marketplace.visualstudio.com/items?itemName=iliketocode2.owui-agent", isGithub: false },
      { label: "GitHub", url: "https://github.com/iliketocode2/OpenUI-Plugin", isGithub: true }
    ],
    tags: {
      technologies: ["TypeScript", "JavaScript", "VS Code API", "Open WebUI", "Ollama"],
      categories: ["Software"]
    },
    featured: true,
    discipline: "Computer Science"
  },
  {
    title: "Rogers Cup - Virtual Ping-Pong",
    date: "Fall 2026 | Python, JavaScript, Three.js, MediaPipe, OpenVINO, MQTT",
    sortDate: "2026-10",
    size: "xl",
    description: `A virtual table tennis game for ME193 Robotics where a LEGO Education Double Motor
    is the paddle. The webcam cuts the player out of the room and places them at a 3D table: MediaPipe
    pose tracking says where the paddle is, the motor's gyro says when you swing, and a hit only counts
    when both agree. Two commentators call the match, one scripted with about 1,200 pre-rendered clips
    and one written live by Qwen3-4B running locally on the laptop's GPU through OpenVINO. An Arduino
    UNO Q publishes the live weather at Tufts over MQTT, and the arena's sky, lighting, rain and snow
    follow it. Python owns all of the game rules and physics at 60 Hz, while the browser only draws.`,
    imageUrl: "/images/Rogers Cup/title.png",
    images: [
      "/images/Rogers Cup/architecture.png",
      "/images/Rogers Cup/gameplay.png",
      "/images/Rogers Cup/commentary.png",
      "/images/Rogers Cup/weather.png",
      "/images/Rogers Cup/performance.png"
    ],
    links: [
      { label: "Slides (PDF)", url: "/pdfs/Rogers-Cup-slides.pdf", isGithub: false },
      { label: "GitHub", url: "https://github.com/iliketocode2/ME193-Robotics/tree/will-main/Public%20stuff/projects/Project%205%20-%20Virtual%20Ping%20Pong", isGithub: true }
    ],
    tags: {
      technologies: ["Python", "JavaScript", "Three.js", "MediaPipe", "OpenVINO", "MQTT", "LEGO", "Arduino"],
      categories: ["Software", "Robotics", "Game Development"]
    },
    discipline: "Computer Science"
  },
  {
    title: "µNorman",
    date: "September 2026 - Present | Rust, WebAssembly, JavaScript",
    sortDate: "2026-09",
    size: "xl",
    description: "µNorman is a small programming language for AI agents, with typed model calls, budgets in money and time, capabilities for tools, and dataflow concurrency. It's designed in the style of Norman Ramsey's Programming Languages: Build, Prove, and Compare and implemented as a definitional interpreter in Rust.",
    imageUrl: "/images/munorman.png",
    links: [
      { label: "Docs", url: "https://norman-docs.vercel.app/", isGithub: false },
      { label: "GitHub", url: "https://github.com/iliketocode2/Norman", isGithub: true }
    ],
    tags: {
      technologies: ["Rust", "WebAssembly", "JavaScript"],
      categories: ["Research", "Software"]
    },
    featured: true,
    discipline: "Computer Science"
  },
  {
    title: "User-Centered Treat Dispenser",
    date: "March - May 2026",
    sortDate: "2026-04",
    size: "lg",
    description: `A user-centered design project in a team of five to build a dog treat dispenser
    for a wheelchair user. Starting from the user's needs and market research, we went through low and
    medium fidelity prototypes and design reviews before arriving at a laser-cut wooden housing that
    mounts to the right side of the wheelchair and lifts off for refilling and cleaning. Inside, a
    feed funnel and agitator keep treats moving toward a geared indexer so a light press of the
    actuation lever releases one or two treats at a time. For our prototype, I laser-cut the housing
    and 3D printed the feed funnels.`,
    imageUrl: "/images/ME40 Project Images/treat-dispenser-internal.jpg",
    tags: {
      technologies: ["SOLIDWORKS", "Laser Cutting", "3D Printing", "Stepper Motor"],
      categories: ["CAD/Design", "Manufacturing"]
    },
    discipline: "Mechanical Engineering"
  },
  {
    title: "Motorized Embosser",
    date: "March 2026",
    sortDate: "2026-03",
    size: "lg",
    description: `Working with a partner, I designed and built a motorized embosser that presses a
    design between a matched positive and negative die. A DC motor drives a gear train
    into a Scotch yoke, which converts the motor's rotation into the back-and-forth stroke of the die
    along a dowel shaft. The frame is laser-cut acrylic, the yoke, dies, and supports are 3D printed
    in PLA, and the full assembly was modeled in SOLIDWORKS with assembly and exploded-view drawings.`,
    imageUrl: "/images/ME40 Project Images/embosser.jpg",
    images: [
      "/images/ME40 Project Images/embosser-cad.jpg"
    ],
    tags: {
      technologies: ["SOLIDWORKS", "Laser Cutting", "3D Printing"],
      categories: ["CAD/Design", "Manufacturing"]
    },
    discipline: "Mechanical Engineering"
  },
  {
    title: "Food Chopper Teardown",
    date: "February 2026",
    sortDate: "2026-02",
    size: "md",
    description: `With a partner, I took apart an OXO hand-operated food chopper, documented each of
    its twelve components, and rebuilt the entire device as a SOLIDWORKS assembly with mates,
    animations, and an exploded-view drawing. I modeled the top half of the mechanism (the plunger,
    rotation mechanism, and main body) and wrote the product decomposition and a design analysis
    of how changing the return spring's stiffness would affect user force, blade return, and
    cutting performance.`,
    imageUrl: "/images/ME40 Project Images/slicer.jpg",
    images: [
      "/images/ME40 Project Images/slicer-teardown.jpg",
      "/images/ME40 Project Images/slicer-assembly-drawing.jpg"
    ],
    tags: {
      technologies: ["SOLIDWORKS"],
      categories: ["CAD/Design", "Analysis"]
    },
    discipline: "Mechanical Engineering"
  },
  {
    title: "Water Bottle CAD Model",
    date: "January 2026",
    sortDate: "2026-01",
    size: "sm",
    description: `A SOLIDWORKS model of an insulated water bottle, built as separate body, cap, and
    handle parts and brought together in an assembly. The project practiced the revolve, loft, and
    sweep features, and finished with a dimensioned engineering drawing of the bottle body.`,
    imageUrl: "/images/ME40 Project Images/water-bottle.jpg",
    images: [
      "/images/ME40 Project Images/water-bottle-drawing.jpg"
    ],
    tags: {
      technologies: ["SOLIDWORKS"],
      categories: ["CAD/Design"]
    },
    discipline: "Mechanical Engineering"
  },
  {
    title: "JumboMap",
    date: "February 2025 - Present | React.js, Next.js, Typescript, Tailwind CSS, PostgreSQL, Neon",
    sortDate: "2025-02",
    size: "lg",
    description: "Originally started as a Hackathon project at JumboHack 2025, the initial prototype of this site was developed by myself and a team of five others in 36 hours. Since then we have continued to expand and refine the capabilities of the website which is designed for easier navigation of events at Tufts University.",
    imageUrl: "/images/jumbomap.png",
    links: [
      { label: "Website", url: "https://jumbohack2025.vercel.app/", isGithub: false }
    ],
    tags: {
      technologies: ["React.js", "Next.js", "TypeScript", "CSS", "PostgreSQL", "Neon"],
      categories: ["Web Development"]
    },
    discipline: "Computer Science"
  },
  {
      title: "C & Assembly Projects",
      date: "September 2025 - December 2025",
      sortDate: "2025-12",
      size: "lg",
      description: `A collection of systems programming projects written in C and x86 assembly language. 
      These projects focused on low-level programming, memory management, performance optimization, 
      and understanding computer architecture fundamentals.`,
      imageUrl: "/images/CS40.png",
      tags: {
        technologies: ["C", "x86 assembly language"],
        categories: ["Software"]
      },
      discipline: "Computer Science",
      academicProject: true,
      slug: "c-assembly-projects",
      subProjects: [
        {
          title: "Assembly-Language Programming (RPN Calculator)",
          date: "12/8/2025",
          description: `A fully functional Reverse Polish Notation (RPN) calculator implemented entirely in Universal Machine Assembly language. The system uses a finite-state machine to process character-by-character numerical input and manages a value stack for arithmetic operations. The implementation required strictly adhering to a recommended calling convention, creating custom macro instructions, and managing low-level program sections to ensure the assembly code mirrored the behavior of a reference C implementation.`
        },
        {
          title: "Code Improvement Through Profiling",
          date: "12/1/2025",
          description: `A performance-tuning project dedicated to optimizing a Universal Machine emulator by identifying and eliminating computational bottlenecks. Using qcachegrind and valgrind, I profiled the emulator while running the "sandmark" benchmark to isolate high-latency instructions and memory access patterns. Improvements were achieved through code-tuning techniques such as reducing function-call overhead and optimizing the inner instruction-dispatch loop, resulting in measurable increases in MIPS performance`
        },
        {
          title: "A Universal Virtual Machine (UM)",
          date: "11/17/2025",
          description: `A software emulator for the "Universal Machine," a 32-bit virtual architecture featuring segmented memory and a custom instruction set. The system implements a complete execution cycle to run compiled .um binaries, managing a machine state that includes eight general-purpose registers and dynamic memory mapping. Key technical challenges included simulating 32-bit segment identifiers on a native 64-bit system and optimizing the instruction-dispatch loop to meet specific millions-of-instructions-per-second (MIPS) performance benchmarks.`
        },
        {
          title: "Analysis of AMD64 Assembly Code (The Binary Bomb)",
          date: "11/3/2025",
          description: `A reverse-engineering project focused on defusing a "binary bomb" executable by analyzing its AMD64 (x86_64) assembly code. Using the GNU Debugger (GDB) and objdump, I performed deep-dive analysis into six distinct phases of increasing complexity, identifying control-flow structures, stack frame management, and data-flow patterns. This required a precise understanding of the calling convention, register usage, and the Instruction Set Architecture (ISA) level representation of C procedures.`
        },
        {
          title: "Machine Arithmetic",
          date: "10/21/2025",
          description: `A lossy image compression tool modeled after the JPEG standard, utilizing color space transformation and discrete cosine transforms (DCT). The program converts PPM images from RGB to component video before quantizing luminance and chroma data into 32-bit codewords. A significant portion of the project involved building a robust Bitpack interface to manipulate bit-level data, requiring careful handling of two's-complement signed integers and floating-point precision6666.`
        },
        {
          title: "Locality-Optimized PPM Rotator/Reflector",
          date: "10/7/2025",
          description: `An experimental study of cache performance and memory locality through the implementation of polymorphic, blocked 2D arrays. The project focused on optimizing image rotation algorithms by comparing row-major, column-major, and block-major access patterns. Technical deliverables included a performance analysis that used cache-hit predictions and measurement tools to explain the dramatic execution-time differences caused by spatial and temporal locality in the CPU cache.`
        },
        {
          title: "Interfaces, Implementations, and Images",
          date: "9/25/2025",
          description: `A suite of data structures and applications built around custom 2D unboxed arrays (UArray2) and bit-mapped arrays (Bit2). The project demonstrates modular design through two primary applications: a Sudoku solution verifier and an "unblackedges" tool that utilizes a depth-first search (DFS) or similar traversal to remove bordering black pixels from PBM images. This assignment emphasized the design of clean function contracts, representation invariants, and polymorphic interfaces.`
        },
        {
          title: "Files, Pictures, and Interfaces",
          date: "9/15/2025",
          description: `An image restoration utility designed to recover corrupted digital images by identifying and extracting hidden data within a proprietary file format. The project involved implementing a modular readaline interface for robust input handling and building a restoration engine that uses pattern recognition to filter out "treacherous" data. This served as an introduction to managing memory with Hanson’s interfaces and developing large-scale C programs with a heavy focus on modularity and pointer arithmetic.`
        }
      ]
    },
      {
        title: "Beam Deflection Analysis - Cantilevered and Simply Supported",
        date: "December 2025",
        sortDate: "2025-12",
        size: "lg",
        description: `Experimental and analytical study of beam mechanics, focusing on the 
        deflection and stress profiles of steel, aluminum, and acrylic under varying support 
        conditions. With a partner, we conducted theoretical calculations and physical 
        experiments to validate Euler-Bernoulli beam theory, specifically analyzing how 
        geometric orientation influences stiffness in acrylic rods. The study required 
        Finite Element Analysis (FEA) to correlate simulated stress distributions with 
        physical results.`,
        imageUrl: "/images/pdf_images/acrylic_polar1.jpeg",
        tags: {
          technologies: ["SOLIDWORKS FEA", "Latex"],
          categories: ["Analysis"]
        },
        discipline: "Mechanical Engineering",
        pdfUrl: "/pdfs/ME20___Project2___Maggie_Will.pdf",
        slug: "Beam-Deflection-Analysis"
      },
      {
        title: "Hip Truss Analysis",
        date: "October 2025",
        sortDate: "2025-10",
        size: "md",
        description: `Working in a group of two, this project focused on the design and 
        structural analysis of a statically determinate truss. The workflow involved 
        calculating theoretical support reactions and internal member forces using the 
        Method of Joints and Method of Sections. After performing manual calculations, 
        we constructed a physical model to experimentally verify the support reactions 
        under various loading conditions. We also validated the results by developing a 
        MATLAB script to perform the matrix analysis of the truss’s equilibrium equations.`,
        imageUrl: "/images/pdf_images/loadingcondition2.jpg",
        tags: {
          technologies: ["SOLIDWORKS FEA", "Latex", "MATLAB"],
          categories: ["Analysis"]
        },
        discipline: "Mechanical Engineering",
        pdfUrl: "/pdfs/ME20___Project1___Maggie_Will.pdf",
        slug: "Hip-Truss-Analysis"
      },
      {
        title: "FEA Analysis of a Cantilevered Beam",
        date: "October 2025",
        sortDate: "2025-10",
        size: "md",
        description: `This project focused on the fundamentals of Finite Element Analysis (FEA) 
        by simulating a copper cantilever beam under a 75 lbf load. The study involved 
        configuring boundary conditions, generating meshes, and extracting displacement 
        and von Mises stress plots. A critical component was the analytical verification 
        of the results, where FEA data was validated against Euler-Bernoulli beam theory. 
        Additionally, the study evaluated the transition from elastic to plastic deformation 
        to determine the maximum load threshold before material yield.`,
        imageUrl: "/images/pdf_images/SZ.png",
        tags: {
          technologies: ["SOLIDWORKS FEA", "Latex"],
          categories: ["Analysis"]
        },
        discipline: "Mechanical Engineering",
        pdfUrl: "/pdfs/ME10___FEA_LAB___William_Goldman.pdf",
        slug: "FEA-of-a-Cantilevered-Beam"
      },
      {
        title: "Step Stool",
        date: "December 2025",
        sortDate: "2025-12",
        size: "xl",
        description: `The step ladder project was a 3-week design and build process that 
        consisted of an initial round of designs in OnShape and SOLIDWORKS, followed by 
        an FEA in SOLIDWORKS to simulate loads on the final design. The build process took 
        approximately two weeks, first done with initial testing on 1/32" and later 1/16" 
        material before completing the final build. The resulting step ladder (step stool) 
        could hold members of the building team with ease (up to 180lbs).`,
        imageUrl: "/images/ME10 Project Images/Final Project - StepLadder/Final Step.jpeg",
        images: [
          "/images/ME10 Project Images/Final Project - StepLadder/English Roller.jpeg",
          "/images/ME10 Project Images/Final Project - StepLadder/Iron Worker.jpeg",
          "/images/ME10 Project Images/Final Project - StepLadder/16step.jpeg",
          "/images/ME10 Project Images/Final Project - StepLadder/waterjet.jpeg",
          "/images/ME10 Project Images/Final Project - StepLadder/16side_allfour.jpeg",
          "/images/ME10 Project Images/Final Project - StepLadder/Bead Roller.jpeg"
        ],
        tags: {
          technologies: ["Ironworker", "Waterjet", "Drill Press", "Hydraulic Press"],
          categories: ["Manufacturing", "CAD/Design"]
        },
        discipline: "Mechanical Engineering",
        pdfUrl: "/pdfs/ME10 Final Project Report - Google Docs.pdf",
        slug: "step-stool"
      },
      {
        title: "Acrylic Phone Stand & Injection Molding",
        date: "November 2025",
        sortDate: "2025-11",
        size: "md",
        description: `This lab focused on the fundamentals of polymer processing, 
        specifically exploring the manufacturing techniques of injection molding 
        and thermal forming. I produced standardized "dogbone" test specimens for tensile
        analysis and fabricated an acrylic phone stand using localized heating.`,
        imageUrl: "/images/ME10 Project Images/Project6.1.jpeg",
        images: [
          "/images/ME10 Project Images/Project6.jpeg", 
          "/images/ME10 Project Images/Injection Molder.jpeg"
        ],
        tags: {
          technologies: ["Injection Molding", "Strip Heater", "Instron"],
          categories: ["Manufacturing"]
        },
        discipline: "Mechanical Engineering"
      },
      {
        title: "Tea Candle Holder",
        date: "November 2025",
        sortDate: "2025-11",
        size: "sm",
        description: `Using the cold saw and Ironworker, I manufactured a small tea candle
        holder! This involved the fabrication of a three-piece assembly consisting of an 
        Aluminum ring, a steel plate, and a steel stand.`,
        imageUrl: "/images/ME10 Project Images/Project5.jpeg",
        images: [
          "/images/ME10 Project Images/Project5.1.jpeg" 
        ],
        tags: {
          technologies: ["Sheet Metal Work", "Ironworker", "Cold Saw"],
          categories: ["Manufacturing"]
        },
        discipline: "Mechanical Engineering"
      },
      {
        title: "Sheet Metal Box",
        date: "October 2025",
        sortDate: "2025-10",
        size: "sm",
        description: `A simple box made of 1/32" Aluminum. The goal was to practice using
        the sheet metal break, table sheet metal bender, bead roller, English Wheel, and 
        various punches and rivets.`,
        imageUrl: "/images/ME10 Project Images/Project4.jpeg",
        tags: {
          technologies: ["Sheet Metal Work"],
          categories: ["Manufacturing"]
        },
        discipline: "Mechanical Engineering"
      },
      {
        title: "Gear Sand Casting",
        date: "September 2025",
        sortDate: "2025-09",
        size: "sm",
        description: `This project was an introduction to sand casting and how to design a 
        proper mold with a runner and a sprue. I chose to make a gear which was casted
        with molten pewter.`,
        imageUrl: "/images/ME10 Project Images/Project2.jpeg",
        images: [
          "/images/ME10 Project Images/Project2.1.jpeg", 
          "/images/ME10 Project Images/Project2.2.jpeg"
        ],
        tags: {
          technologies: ["Sand Casting", "Belt Sander"],
          categories: ["Manufacturing"]
        },
        discipline: "Mechanical Engineering"
      },
      {
        title: "Press Support Base",
        date: "September 2025",
        sortDate: "2025-09",
        size: "sm",
        description: `This lab activity focused on developing proficiency with the horizontal and vertical bandsaws, 
        the drill press, and the belt sander. The goal was to fabricate a precision part from 
        Aluminum 6061-T6511 stock, requiring that the tolerances specified in the 
        engineering drawings were met. The final success of the project was determined by whether the finished part could 
        fit into a precision-machined gage block.`,
        imageUrl: "/images/ME10 Project Images/Project1.jpeg",
        tags: {
          technologies: ["Drill Press", "Vertical Bandsaw"],
          categories: ["Manufacturing"]
        },
        discipline: "Mechanical Engineering"
    },
    {
        title: "Technologies and Designs for Remote Robotics Competition",
        date: "July 2025 | MicroPython, Python, JavaScript, OpenCV, Websockets, WebRTC, Pyscript.com",
        sortDate: "2025-07",
        size: "xl",
        description: "Inspired by FIRST LEGO League, this project explored and developed multiple mission-based robotics competitions using LEGO SPIKE, LEGO Science Hardware, and OpenMV cameras. Real-time Apriltag tracking (via OpenCV and Pupil-Apriltags) enabled projection of both a team's and their opponent's robot positions onto a shared field, with communication handled through WebSockets and Bluetooth protocols using PyScript.com interfaces.",
        imageUrl: "/images/Apriltag overview1.png",
        links: [
          { label: "Documentation", url: "https://fetlab.notion.site/Remote-FLL-Competition-237df3d0e05280e09622c856f06f14f7", isGithub: false },
          { label: "GitHub", url: "https://github.com/tuftsceeo/Remote-Robotics-Competition", isGithub: true }
        ],
        images: [
          "/images/Demo Field Setup (Marked up).png",
          "/images/robot and controller.jpeg"
        ],
        tags: {
          technologies: ["MicroPython", "Python", "JavaScript", "Websockets", "WebRTC", "Pyscript.com"],
          categories: ["Research", "Robotics", "Software"]
        }
    },
    {
        title: "Websocket Communication with ESP32s",
        date: "June 2025 | MicroPython, Python, TCP/IP, Websockets",
        sortDate: "2025-06",
        size: "md",
        description: "This project explored the feasibility of creating a direct WebSocket connection written in MicroPython from ESP32 \"Smart Motors\" to a secure JSON-based messaging system called channels, without relying on intermediary PyScript webpages.",
        imageUrl: "/images/Smart Motor Swarm img.png",
        links: [
          { label: "Documentation", url: "https://fetlab.notion.site/Smart-Motors-with-Websockets-23cdf3d0e05280e59db1ee467530549b?source=copy_link", isGithub: false },
          { label: "GitHub", url: "https://github.com/iliketocode2/Smart-Motors", isGithub: true }
        ],
        tags: {
          technologies: ["MicroPython", "Python", "TCP/IP", "Websockets"],
          categories: ["Research", "Software"]
        },
        discipline: "Computer Science"
    },
    {
        title: "Gerp - Directory Search Tool",
        date: "May 2025 | C++, Data Structures, Hash Tables",
        sortDate: "2025-05",
        size: "md",
        description: "C++ implementation of a simplified Unix grep tool that recursively searches through directory structures. Features custom hash table with quadratic probing for efficient word indexing, case-sensitive and case-insensitive search modes, memory-optimized file path storage, and query processing with various commands.",
        imageUrl: "/images/gerp.png",
        links: [],
        tags: {
          technologies: ["C++"],
          categories: ["Software"]
        },
        academicProject: true,
        discipline: "Computer Science"
    },
    {
        title: "Satellite Orbit Simulation Toolkit",
        date: "April 2025 | MATLAB, Numerical Methods, GUI Development",
        sortDate: "2025-04",
        size: "md",
        description: "A MATLAB simulation toolkit for satellite orbital mechanics featuring multiple numerical methods (Euler, Runge-Kutta 4,5), interactive GUI for parameter selection, 3D visualization with Earth texture mapping, and orbital stability analysis. Demonstrates Newton-Raphson root finding and cubic spline interpolation.",
        imageUrl: "/images/matlab_final.png",
        links: [],
        tags: {
          technologies: ["MATLAB"],
          categories: ["Research", "Software"]
        },
        academicProject: true,
        discipline: "Computer Science"
    },
    {
        title: "Somerville Museum Website - JumboCode",
        date: "September 2024 - May 2025 | React.js, Next.js, JavaScript, CSS, PostgreSQL, Neon",
        sortDate: "2024-09",
        size: "lg",
        description: "Working with a team of 13 other Tufts students, we developed an inventory management system for a local museum in Somerville, MA. The project was developed as part of the JumboCode organization at Tufts University.",
        imageUrl: "/images/Somerville Museum Dashboard.png",
        links: [
          { label: "Website", url: "https://somervillemuseum.vercel.app/", isGithub: false },
          { label: "GitHub", url: "https://github.com/JumboCode/somerville-museum", isGithub: true }
        ],
        tags: {
          technologies: ["React.js", "Next.js", "JavaScript", "CSS", "PostgreSQL", "Neon"],
          categories: ["Web Development"]
        },
        discipline: "Computer Science"
    },
    {
        title: "InterSystems $VECTOR Data Type in Rust",
        date: "January 2025 | Rust",
        sortDate: "2025-01",
        size: "md",
        description: "During January 2025, I worked as a team member of a project group whose goal was to implement the InterSystems $VECTOR data type in Rust. This was an unpaid internship through Tufts and I worked with an Intersystems developer on the project.",
        imageUrl: "/images/IrisVector.png",
        links: [
          { label: "GitHub", url: "https://github.com/iliketocode2/Rust-VECTOR", isGithub: true }
        ],
        tags: {
          technologies: ["Rust"],
          categories: ["Research", "Software"]
        },
        discipline: "Computer Science"
    },
    {
      title: "MealPlanGuru",
      date: "January 2025 | React.js, Next.js, Tailwind CSS, PostgreSQL, Neon, Resend Email",
      sortDate: "2025-01",
      size: "lg",
      description: "A website designed to help students at Boston universities learn more about their meal plans.",
      imageUrl: "/images/mealplangurus.png",
      links: [
        { label: "Website", url: "https://www.mealplangurus.com/", isGithub: false },
        { label: "GitHub", url: "https://github.com/iliketocode2/mealplanguruofficial", isGithub: true }
      ],
      tags: {
        technologies: ["React.js", "Next.js", "CSS", "PostgreSQL", "Neon", "Resend Email"],
        categories: ["Web Development"]
      },
      discipline: "Computer Science"
    },
    {
      title: "LEGO SPIKE Test Rig",
      date: "Winter 2024 | HTML, JavaScript, CSS, Python, MicroPython, LEGO",
      sortDate: "2024-12",
      size: "md",
      description: "A website and physical rig to test the installation of new firmware on the LEGO SPIKE. Research project for the Tufts Center for Engineering Education and Outreach.",
      imageUrl: "/images/testRigSite.png",
      links: [
        { label: "Website", url: "https://iliketocode2.pyscriptapps.com/firmware-rig-feedback/latest/", isGithub: false },
        { label: "GitHub", url: "https://github.com/iliketocode2/Lego-Spike-Test-Rig", isGithub: true }
      ],
      tags: {
        technologies: ["HTML", "JavaScript", "CSS", "Python", "MicroPython", "LEGO"],
        categories: ["Research", "Software"]
      }
    },
    {
        title: "AI Mini Golf",
        date: "August 2024 | HTML, JavaScript, CSS",
        sortDate: "2024-08",
        size: "md",
        description: "A fun simulation that enables users to draw a mini golf course on a grid and then find the best path through it with a Q-learning algorithm.",
        imageUrl: "/images/mini golf interface.png",
        links: [
            { label: "Website", url: "https://iliketocode2.github.io/AI-Mini-Golf/", isGithub: false },
            { label: "GitHub", url: "https://github.com/iliketocode2/AI-Mini-Golf", isGithub: true }
        ],
        tags: {
          technologies: ["HTML", "JavaScript", "CSS"],
          categories: ["Game Development", "Research"]
        },
        discipline: "Computer Science"
    },
    {
        title: "LEGO SPIKE AI Maze",
        date: "July 2024 | HTML, JavaScript, CSS, Python, LEGO",
        sortDate: "2024-07",
        size: "lg",
        description: "As a research project for the Tufts Center for Engineering Education and Outreach, I developed a Lego labyrinth that is able to solve itself. This project integrated an openMV camera with a Lego Spike, all sending and receiving data from my computer.",
        imageUrl: "/images/MazeAndInterfaceRender.png",
        links: [
            { label: "GitHub", url: "https://github.com/iliketocode2/Lego-Spike-AI-Labyrinth", isGithub: true }
        ],
        tags: {
          technologies: ["HTML", "JavaScript", "CSS", "Python", "LEGO"],
          categories: ["Research", "Robotics"]
        }
    },
    {
        title: "5276 Robotics Website",
        date: "2023 - 2024 | HTML, JavaScript, CSS",
        sortDate: "2023-09",
        size: "sm",
        description: "I made this website for my school's FIRST Robotics team. It was the first major website that I actually deployed. The website has since be rebuilt by the team's new leadership, but the code is still buried in the original repository.",
        imageUrl: "/images/robotics team cover.png",
        links: [
            { label: "GitHub", url: "https://github.com/5276-Dover-Sherborn-Robotcs/DSRobotics5276-Web", isGithub: true }
        ],
        tags: {
          technologies: ["HTML", "JavaScript", "CSS"],
          categories: ["Web Development"]
        },
        discipline: "Computer Science"
    },
    {
        title: "Hook Mechanism and Spool Design for FTC Robot",
        date: "Jan 2024 | Shapr3D",
        sortDate: "2024-01",
        size: "md",
        description: "These are some of the parts I designed for our team's robot during the 2023-24 season. The hook mechanism was able to lift the robot off the ground using a tape measure mounted inside of and controlled by this geared setup.",
        imageUrl: "/images/robot24.jpg",
        links: [
            { label: "Hook Design", url: "https://collaborate.shapr3d.com/v/ph_cqrzNmELp2-bVyTiZt", isGithub: false },
            { label: "Spool Design", url: "https://collaborate.shapr3d.com/v/ltu1S9aaVxZQYumGc5XWy", isGithub: false },
        ],
        tags: {
          technologies: ["Shapr3D"],
          categories: ["CAD/Design", "Robotics"]
        },
        discipline: "Mechanical Engineering"
    },
    {
      title: "CoreXY Microscrope",
      date: "May - June 2023 | Onshape, Fusion 360",
      sortDate: "2023-05",
      size: "lg",
      description: "Developed in collaboration with Cellino BioTech, this open-source research project explored the feasibility of repurposing 3D printer architecture for automated microscopy. The system used a CoreXY motion chassis to maneuver a high-resolution camera and microscopic lens over cell plates, controlled with a Raspberry Pi.",
      imageUrl: "/images/microscopeFusion360.png",
      images: [
        "/images/microscope1.jpg",
        "/images/microscope2.jpg"
      ],
      tags: {
        technologies: ["Onshape", "Fusion 360"],
        categories: ["CAD/Design", "Research"]
      },
      discipline: "Mechanical Engineering"
    },
    {
        title: "Pong Game",
        date: "April 2021 | JavaScript",
        sortDate: "2021-04",
        size: "sm",
        description: "A pong game that I created on Code.org's app lab.",
        imageUrl: "/images/willPong1.png",
        links: [
            { label: "Pong Game", url: "https://studio.code.org/projects/applab/o0hDC9nUEVWDZsVRUaRonSjqOA-t3MYLHqWAwwaGW9U", isGithub: false },
        ],
        tags: {
          technologies: ["JavaScript"],
          categories: ["Game Development"]
        },
        discipline: "Computer Science"
    },
    {
        title: "Mandelbrot Fractal Generator",
        date: "May 2020 | HTML, JavaScript, CSS",
        sortDate: "2020-05",
        size: "sm",
        description: "A website that generates iterations of the Mandelbrot Set with zoom capabilities.",
        imageUrl: "/images/willFractal2.png",
        links: [
            { label: "Fractal Generator", url: "https://replit.com/@iliketocode2/Wills-Fractal-Generator-v1", isGithub: false },
        ],
        tags: {
          technologies: ["HTML", "JavaScript", "CSS"],
          categories: ["Web Development"]
        },
        discipline: "Computer Science"
    },
    {
        title: "Model Rockets",
        date: "2015 - 2023 | Estes and Custom Builds",
        sortDate: "2015-01",
        size: "sm",
        description: "In my spare time I enjoy building model rockets and launching them-- from double staged models to pyramid versions they're a fun summer and fall project.",
        imageUrl: "/images/rockets.jpg",
        links: [],
        tags: {
          technologies: [],
          categories: ["CAD/Design"]
        },
        discipline: "Mechanical Engineering"
    }
];