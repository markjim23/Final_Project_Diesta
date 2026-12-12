const pcParts = {
  cpu: {
    name: "CPU",
    fullName: "Central Processing Unit",
    what: "A small chip that follows the instructions of your programs.",
    job: "It does calculations and coordinates the other parts.",
    why: "The PC cannot run without it, and a faster one helps apps respond sooner.",
    specs: ["Cores and threads: how much work it can handle at once", "Clock speed, measured in GHz", "Socket type, which must suit the motherboard"],
    examples: "Intel Core and AMD Ryzen processors, used for everything from browsing to video editing."
  },
  gpu: {
    name: "GPU",
    fullName: "Graphics Processing Unit",
    what: "A processor designed to do many similar calculations at the same time.",
    job: "It creates the images, video and 3D graphics you see on screen.",
    why: "It matters for gaming and design. Many CPUs have built-in graphics, so a separate card is not always needed.",
    specs: ["Video memory (VRAM), measured in GB", "Display ports such as HDMI and DisplayPort", "Power use and card length"],
    examples: "NVIDIA GeForce, AMD Radeon and Intel Arc, used for games, 3D design and AI."
  },
  motherboard: {
    name: "Motherboard",
    fullName: "The main circuit board",
    what: "The large board that the other parts plug into or connect to.",
    job: "It lets the parts share data and passes power to many of them.",
    why: "It decides which CPU and RAM you can use and how far you can upgrade.",
    specs: ["Size: ATX, Micro-ATX or Mini-ITX", "CPU socket and chipset", "Number of RAM, M.2 and PCIe slots"],
    examples: "Boards from ASUS, MSI and Gigabyte, found in home, office and gaming PCs."
  },
  ram: {
    name: "RAM",
    fullName: "Random Access Memory",
    what: "Fast, temporary memory that empties when the PC is turned off.",
    job: "It holds the programs and files you are using right now.",
    why: "Too little RAM makes a PC slow when many things are open.",
    specs: ["Capacity, commonly 8 to 64 GB", "Type, such as DDR4 or DDR5", "Speed, measured in MT/s"],
    examples: "Kingston Fury and Corsair Vengeance, which help with multitasking and gaming."
  },
  storage: {
    name: "Storage",
    fullName: "Solid state drive (SSD) or hard disk drive (HDD)",
    what: "The place where data stays even when the power is off.",
    job: "It keeps your operating system, apps and files.",
    why: "An SSD starts the PC and opens apps much faster than an HDD.",
    specs: ["Capacity in GB or TB", "SSD: no moving parts and faster", "HDD: spinning disks, usually cheaper per TB", "Connection: SATA or NVMe (SSD only)"],
    examples: "Samsung, Western Digital and Seagate drives, used for games, documents and backups."
  },
  psu: {
    name: "PSU",
    fullName: "Power Supply Unit",
    what: "The box that powers the computer.",
    job: "It turns AC power from the wall into the DC power the parts need.",
    why: "A weak or poor quality unit can cause crashes or damage.",
    specs: ["Wattage, such as 450 to 850 W", "Efficiency rating, such as 80 PLUS", "Modular or fixed cables"],
    examples: "Corsair, Seasonic and Cooler Master units, chosen to match the PC power needs."
  }
};