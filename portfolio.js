const mongoose = require("mongoose");

const MONGO_URI = "mongodb://127.0.0.1:27017/Week8";

const PersonSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  salary: Number,
  city: String,
});

const Person = mongoose.model("Person", PersonSchema);

async function savePeopleWithCities() {
  const people = [
    { name: "Maya Patel", age: 26, gender: "Female", salary: 32000, city: "London" },
    { name: "Leo Smith", age: 31, gender: "Male", salary: 38000, city: "London" },
    { name: "Nina Khan", age: 28, gender: "Female", salary: 36000, city: "Manchester" },
  ];

  for (const person of people) {
    await Person.updateOne(
      { name: person.name },
      { $set: person },
      { upsert: true }
    );
  }

  console.log(`Portfolio records saved: ${people.length}`);
}

async function findPeopleByCity(city) {
  const people = await Person.find({ city }, "name age gender salary city -_id").lean();

  console.log(`Records found in ${city}: ${people.length}`);
  console.table(people);
}

async function main() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    await savePeopleWithCities();
    await findPeopleByCity("London");
  } catch (error) {
    console.error("MongoDB operation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

main();