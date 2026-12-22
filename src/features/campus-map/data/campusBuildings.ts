import type { CampusBuilding } from "@/types/lab";

export const campusBuildings: CampusBuilding[] = [
  {
    id: "admin",
    name: "Administration Block",
    description:
      "Houses the Principal's office, admissions, and administrative departments.",
    position: [30.858775, 75.860585],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
    address: "Main Campus, Near Gate 1",
    offices: [
      "Principal's Office (Dr. Sehijpal Singh Khangura)",
      "Admissions Cell",
      "Accounts Department",
      "HR Office",
    ],
  },
  {
    id: "ece",
    name: "ECE Department",
    description:
      "Established in 1981. The department focuses on VLSI, Communication, and Signal Processing.",
    position: [30.858154, 75.86161],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
    address: "Academic Block, 2nd Floor",
    offices: [
      "HOD: Dr. S. S. Gill",
      "VLSI Lab",
      "Communication Lab",
      "Faculty Rooms",
    ],
  },
  {
    id: "cse",
    name: "Computer Sc. & Engg.",
    description:
      "Established in 1997. Offers UG and PG programs with state-of-the-art computing labs.",
    position: [30.859795, 75.860174],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    address: "IT Block, 1st Floor",
    offices: [
      "HOD: Dr. Parminder Singh",
      "Programming Lab",
      "Networking Lab",
      "Project Room",
    ],
  },
  {
    id: "it",
    name: "Information Technology",
    description:
      "NBA Accredited. Faculty actively research AI, Machine Learning, IoT, and Cyber Security.",
    position: [30.860368, 75.860258],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop",
    address: "IT Block, 2nd Floor",
    offices: [
      "HOD: Dr. K. S. Mann",
      "Data Science Lab",
      "Cyber Security Lab",
    ],
  },
  {
    id: "workshop",
    name: "Mechanical Workshop",
    description:
      "Central workshop for mechanical engineering students. The ME Dept is NBA accredited.",
    position: [30.85873, 75.861639],
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600&auto=format&fit=crop",
    address: "Workshop Zone",
    offices: [
      "HOD: Dr. Sehijpal Singh Khangura",
      "Machine Shop",
      "Welding Section",
      "CAD Lab",
    ],
  },
  {
    id: "electrical",
    name: "Electrical Engineering",
    description:
      "NBA Accredited. Offers B.Tech and M.Tech (Power) with a strong legacy in the power sector.",
    position: [30.858561, 75.861206],
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=600&auto=format&fit=crop",
    address: "Academic Block, Ground Floor",
    offices: [
      "HOD: Dr. Kanwardeep Singh",
      "Machines Lab",
      "Power Systems Lab",
      "Microcontroller & PLC Lab",
    ],
  },
  {
    id: "civil",
    name: "Civil Engineering",
    description:
      "A QIP centre for Ph.D. admissions by AICTE. Focuses on Structural and Environmental Engineering.",
    position: [30.859, 75.861],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600&auto=format&fit=crop",
    address: "Civil Block",
    offices: [
      "HOD: Dr. J. N. Jha",
      "Structures Lab",
      "Surveying Lab",
      "Environmental Lab",
    ],
  },
  {
    id: "library",
    name: "Central Library",
    description:
      "A vast collection of engineering, science, and management resources.",
    position: [30.85824, 75.860417],
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=600&auto=format&fit=crop",
    address: "Academic Block Area",
    offices: [
      "Digital Library Section",
      "Reference Section",
      "Reading Hall",
      "Journal Section",
    ],
  },
  {
    id: "sports",
    name: "Sports Complex",
    description:
      "Indoor and outdoor sports facilities, including a swimming pool.",
    position: [30.858663, 75.863278],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    address: "East Campus",
    offices: ["Gymnasium", "Basketball Court", "Swimming Pool", "Sports Office"],
  },
];
