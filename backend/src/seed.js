require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Unit = require("./models/Unit");
const Incident = require("./models/Incident");

const NODES = [
  { nodeId: "N1", areaName: "Sector 18", lat: 28.57, lng: 77.321 },
  { nodeId: "N2", areaName: "Sector 16", lat: 28.568, lng: 77.326 },
  { nodeId: "N3", areaName: "Botanical Garden", lat: 28.5655, lng: 77.332 },
  { nodeId: "N4", areaName: "Noida City Centre", lat: 28.572, lng: 77.347 },
  { nodeId: "N5", areaName: "Atta Market", lat: 28.5725, lng: 77.3265 },
  { nodeId: "N6", areaName: "District Hospital", lat: 28.567, lng: 77.337 },
  { nodeId: "N7", areaName: "Fire Headquarters", lat: 28.5735, lng: 77.3385 },
  { nodeId: "N8", areaName: "Sector 62", lat: 28.6279, lng: 77.3649 },
  { nodeId: "N9", areaName: "Film City", lat: 28.5692, lng: 77.3145 },
  { nodeId: "N10", areaName: "DND Flyway", lat: 28.5758, lng: 77.3075 },
];

const INCIDENT_TEMPLATES = [
  { type: "ACCIDENT", title: "Multi-vehicle collision near metro pillar", desc: "Three cars involved in a pile-up blocking two lanes during peak traffic.", severity: 8 },
  { type: "ACCIDENT", title: "Two-wheeler skid on wet intersection", desc: "Rider injured near main crossing; traffic slowing down.", severity: 5 },
  { type: "ACCIDENT", title: "Delivery truck overturned on flyway ramp", desc: "Heavy vehicle blocking exit ramp, minor fuel leak reported.", severity: 9 },
  { type: "FIRE", title: "Electrical short-circuit fire in commercial complex", desc: "Smoke visible from second-floor server room; evacuation underway.", severity: 9 },
  { type: "FIRE", title: "Transformer spark and bush fire", desc: "Overhead transformer sparked onto dry roadside vegetation.", severity: 6 },
  { type: "FIRE", title: "Kitchen grease fire at food court", desc: "Sprinklers triggered; smoke spreading to adjacent shops.", severity: 7 },
  { type: "MEDICAL", title: "Cardiac arrest reported at metro station", desc: "Elderly commuter collapsed near ticket counter; CPR in progress.", severity: 10 },
  { type: "MEDICAL", title: "Heatstroke and dehydration at market", desc: "Pedestrian fainted near main entrance; conscious but weak.", severity: 4 },
  { type: "MEDICAL", title: "Construction worker fall from scaffolding", desc: "Suspected fracture and head trauma; immediate ambulance needed.", severity: 9 },
  { type: "CRIME", title: "Chain snatching incident reported", desc: "Two suspects on a black motorcycle fled toward the highway.", severity: 6 },
  { type: "CRIME", title: "ATM tampering alert triggered", desc: "Security alarm activated at standalone ATM kiosk.", severity: 7 },
  { type: "CRIME", title: "Unattended suspicious package", desc: "Black backpack left near bus shelter for over 40 minutes.", severity: 8 },
  { type: "INFRASTRUCTURE", title: "Major water main burst", desc: "Roadway flooding rapidly; commuters unable to cross.", severity: 7 },
  { type: "INFRASTRUCTURE", title: "Fallen tree blocking arterial road", desc: "Large banyan branch snapped after gusty winds.", severity: 5 },
  { type: "INFRASTRUCTURE", title: "Traffic signal outage at busy junction", desc: "All four-way signals dark causing severe gridlock.", severity: 6 },
];

const UNITS_DATA = [
  { unitName: "Ambulance Alpha-1", email: "amb1@urbanshield.com", unitType: "AMBULANCE", nodeIdx: 5 },
  { unitName: "Ambulance Alpha-2", email: "amb2@urbanshield.com", unitType: "AMBULANCE", nodeIdx: 0 },
  { unitName: "Ambulance Beta-1", email: "amb3@urbanshield.com", unitType: "AMBULANCE", nodeIdx: 3 },
  { unitName: "Ambulance Beta-2", email: "amb4@urbanshield.com", unitType: "AMBULANCE", nodeIdx: 7 },
  { unitName: "Fire Squad-1", email: "fire1@urbanshield.com", unitType: "FIRE_BRIGADE", nodeIdx: 6 },
  { unitName: "Fire Squad-2", email: "fire2@urbanshield.com", unitType: "FIRE_BRIGADE", nodeIdx: 1 },
  { unitName: "Fire Squad-3", email: "fire3@urbanshield.com", unitType: "FIRE_BRIGADE", nodeIdx: 4 },
  { unitName: "Fire Squad-4", email: "fire4@urbanshield.com", unitType: "FIRE_BRIGADE", nodeIdx: 8 },
  { unitName: "PCR Van-101", email: "police1@urbanshield.com", unitType: "POLICE", nodeIdx: 0 },
  { unitName: "PCR Van-102", email: "police2@urbanshield.com", unitType: "POLICE", nodeIdx: 2 },
  { unitName: "PCR Van-103", email: "police3@urbanshield.com", unitType: "POLICE", nodeIdx: 9 },
  { unitName: "PCR Van-104", email: "police4@urbanshield.com", unitType: "POLICE", nodeIdx: 7 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB for seeding...");

  const hashedPassword = await bcrypt.hash("password123", 10);

  // Ensure a few citizen accounts exist
  const citizenEmails = [
    { name: "Aarav Sharma", email: "aarav@urbanshield.com" },
    { name: "Priya Verma", email: "priya@urbanshield.com" },
    { name: "Rohan Mehta", email: "rohan@urbanshield.com" },
  ];

  const citizens = [];
  for (const c of citizenEmails) {
    let user = await User.findOne({ email: c.email });
    if (!user) {
      user = await User.create({
        name: c.name,
        email: c.email,
        password: hashedPassword,
        role: "citizen",
      });
    }
    citizens.push(user);
  }

  // Upsert units
  const units = [];
  for (const u of UNITS_DATA) {
    const node = NODES[u.nodeIdx];
    let unit = await Unit.findOne({ email: u.email });
    if (!unit) {
      unit = await Unit.create({
        unitName: u.unitName,
        email: u.email,
        password: hashedPassword,
        unitType: u.unitType,
        availability: true,
        status: "IDLE",
        currentLocation: {
          nodeId: node.nodeId,
          areaName: node.areaName,
          coordinates: { lat: node.lat, lng: node.lng },
        },
      });
    }
    units.push(unit);
  }

  // Clear existing seeded incidents if desired, or add 40 realistic incidents
  const existingCount = await Incident.countDocuments();
  if (existingCount < 20) {
    const statuses = ["REPORTED", "REPORTED", "ASSIGNED", "ON_THE_WAY", "RESOLVED", "RESOLVED"];
    const incidentsToInsert = [];

    for (let i = 0; i < 40; i++) {
      const tpl = INCIDENT_TEMPLATES[i % INCIDENT_TEMPLATES.length];
      const node = NODES[i % NODES.length];
      const citizen = citizens[i % citizens.length];
      const status = statuses[i % statuses.length];
      const assignedUnit = status !== "REPORTED" ? units[i % units.length]._id : null;

      // Slight coordinate jitter so markers don't overlap identically on the map
      const latJitter = ((i % 7) - 3) * 0.0008;
      const lngJitter = ((i % 5) - 2) * 0.0008;

      incidentsToInsert.push({
        title: `${tpl.title} (${node.areaName})`,
        description: tpl.desc,
        type: tpl.type,
        severity: tpl.severity,
        location: {
          nodeId: node.nodeId,
          areaName: node.areaName,
          coordinates: {
            lat: Number((node.lat + latJitter).toFixed(5)),
            lng: Number((node.lng + lngJitter).toFixed(5)),
          },
        },
        status,
        statusHistory: [{ status: "REPORTED", updatedAt: new Date(Date.now() - (40 - i) * 600000) }],
        createdBy: citizen._id,
        assignedUnit,
      });
    }

    await Incident.insertMany(incidentsToInsert);
    console.log(`Inserted ${incidentsToInsert.length} realistic incidents.`);
  } else {
    console.log(`Database already has ${existingCount} incidents; skipping incident insert.`);
  }

  console.log("Seeding complete!");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
