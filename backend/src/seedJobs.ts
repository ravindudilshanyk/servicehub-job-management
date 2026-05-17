import dotenv from "dotenv";
import { connectDB } from "./config/db";
import Job from "./models/Job";

dotenv.config();

const seedJobs = [
  {
    title: "Fix leaking kitchen sink",
    description:
      "The kitchen sink is dripping from the pipe under the cabinet. Please inspect and replace the faulty part.",
    category: "Plumbing",
    location: "Colombo 05",
    contactName: "Nimal Perera",
    contactEmail: "nimal.perera@example.com",
    status: "Open",
  },
  {
    title: "Install ceiling fan in bedroom",
    description:
      "Need a new ceiling fan installed in the master bedroom and the old light fitting checked.",
    category: "Electrical",
    location: "Kandy",
    contactName: "Sahana Jayasinghe",
    contactEmail: "sahana.j@example.com",
    status: "In Progress",
  },
  {
    title: "Repaint front gate and porch",
    description:
      "Front gate has faded paint and the porch wall needs a fresh coat before the weekend.",
    category: "Painting",
    location: "Galle",
    contactName: "Kasun Fernando",
    contactEmail: "kasun.fernando@example.com",
    status: "Closed",
  },
  {
    title: "Deep clean 3-bedroom house",
    description:
      "Requesting a full-house cleaning including kitchen, bathrooms, and windows on Friday morning.",
    category: "Cleaning",
    location: "Negombo",
    contactName: "Dilani Abeysekara",
    contactEmail: "dilani.a@example.com",
    status: "Open",
  },
  {
    title: "Repair wooden wardrobe door",
    description:
      "Wardrobe door is loose and the hinge has come off. Please repair and align the door properly.",
    category: "Carpentry",
    location: "Matara",
    contactName: "Ruwan Silva",
    contactEmail: "ruwan.silva@example.com",
    status: "In Progress",
  },
  {
    title: "Trim overgrown garden hedges",
    description:
      "Front and back garden hedges need trimming. Also remove dry leaves and tidy the lawn edges.",
    category: "Gardening",
    location: "Nugegoda",
    contactName: "Piumi Wickramasinghe",
    contactEmail: "piumi.w@example.com",
    status: "Open",
  },
  {
    title: "Replace bathroom tap",
    description:
      "The bathroom tap is rusted and difficult to close. Replace with a new standard tap set.",
    category: "Plumbing",
    location: "Dehiwala",
    contactName: "Tharindu Rajapaksa",
    contactEmail: "tharindu.r@example.com",
    status: "Closed",
  },
  {
    title: "Outdoor security light wiring",
    description:
      "Need wiring checked and a new security light mounted near the driveway entrance.",
    category: "Electrical",
    location: "Kurunegala",
    contactName: "Ayesha Mohamed",
    contactEmail: "ayesha.m@example.com",
    status: "Open",
  },
];

const run = async () => {
  try {
    await connectDB();
    await Job.deleteMany({});
    await Job.insertMany(seedJobs);
    console.log(`Seeded ${seedJobs.length} jobs after clearing the collection.`);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    process.exit();
  }
};

void run();