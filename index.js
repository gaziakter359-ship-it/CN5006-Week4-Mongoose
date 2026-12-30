const mongoose = require("mongoose");

const MONGO_URI = "mongodb://127.0.0.1:27017/Week8";

const PersonSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  salary: Number,
});

const Person = mongoose.model("Person", PersonSchema);

async function insertOnePerson() {
  const person = new Person({
    name: "Week4 Test Person",
    age: 25,
    gender: "Female",
    salary: 30000,
  });

  const savedPerson = await person.save();
  console.log("Inserted person:", savedPerson.toObject());
}

async function insertManyPeople() {
  const people = [
    { name: "Amira", age: 22, gender: "Female", salary: 28000 },
    { name: "Daniel", age: 29, gender: "Male", salary: 35000 },
    { name: "Sofia", age: 34, gender: "Female", salary: 42000 },
  ];

  const insertedPeople = await Person.insertMany(people);
  console.log(`Records inserted: ${insertedPeople.length}`);
  console.table(
    insertedPeople.map(({ name, age, gender, salary }) => ({
      name,
      age,
      gender,
      salary,
    }))
  );
}

async function findAllPeople() {
  const people = await Person.find({}, "name age gender salary -_id").lean();

  console.log(`Records found: ${people.length}`);
  console.table(people);
}

async function findFemalesByAge(minimumAge) {
  const people = await Person.find(
    { gender: "Female", age: { $gte: minimumAge } },
    "name age gender salary -_id"
  ).lean();

  console.log(`Females aged ${minimumAge} or above: ${people.length}`);
  console.table(people);
}

async function countAllPeople() {
  const total = await Person.countDocuments({});
  console.log(`Total documents: ${total}`);
}

async function deletePeopleOver25() {
  const result = await Person.deleteMany({ age: { $gt: 25 } });
  console.log(`Documents deleted (age greater than 25): ${result.deletedCount}`);
}

async function updateFemaleSalaries() {
  const filter = { gender: "Female" };
  const result = await Person.updateMany(filter, { $set: { salary: 5555 } });

  console.log(`Documents matched: ${result.matchedCount}`);
  console.log(`Documents modified: ${result.modifiedCount}`);

  const people = await Person.find(filter, "name age gender salary -_id").lean();
  console.table(people);
}

async function main() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);
    console.log(`Collection for the Person model: ${Person.collection.name}`);

    await updateFemaleSalaries();
  } catch (error) {
    console.error("MongoDB operation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

main();