const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8';

// Extended Schema including the 'city' field for the Portfolio Activity
const PersonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  gender: String,
  salary: Number,
  city: String
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// Task 1: Insert a single document
async function insertOne() {
  const doc1 = new Person({
    name: 'NHQ',
    age: 32,
    gender: 'Male',
    salary: 1234
  });

  const savedDoc = await doc1.save();
  console.log('One document inserted');
  console.log(savedDoc);
}

// Task 2: Insert multiple documents
async function insertMany() {
  const manypersons = [
    { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
    { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
    { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
    { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
  ];

  const result = await Person.insertMany(manypersons);
  console.log('Many documents inserted');
  console.log(result);
}

// Task 3: Display all documents sorted by salary ascending
async function findAll() {
  const docs = await Person.find({})
    .sort({ salary: 1 })
    .select('name salary age')
    .limit(100);

  console.log('Showing multiple documents');
  docs.forEach(doc => {
    console.log(doc.age, doc.name, doc.salary);
  });
}

// Task 4: Find females aged 30 or above
async function findFemalesOver30() {
  const givenAge = 30;
  const docs = await Person.find({
    gender: 'Female',
    age: { $gte: givenAge }
  })
    .sort({ salary: 1 })
    .select('name salary age')
    .limit(10);

  console.log(`Females aged ${givenAge} or above:`);
  docs.forEach(doc => {
    console.log(doc.age, doc.name, doc.salary);
  });
}

// Task 5: Count total documents in the collection
async function countDocuments() {
  const count = await Person.countDocuments();
  console.log('Total Documents Count:', count);
}

// Task 6: Delete documents where age >= 45
async function deleteManyPersons() {
  const result = await Person.deleteMany({
    age: { $gte: 45 }
  });
  console.log('Deleted documents:', result);
}

// Task 7: Update all females' salary to 5555
async function updateManyPersons() {
  const result = await Person.updateMany(
    { gender: 'Female' },
    { salary: 5555 }
  );
  console.log('Update successful');
  console.log(result);
}

// Portfolio Activity Task 2: Insert records with the 'city' field populated
async function insertRecordsWithCity() {
  const peopleWithCities = [
    { name: 'Kasun Perera', age: 29, gender: 'Male', salary: 4200, city: 'Colombo' },
    { name: 'Nimali Silva', age: 34, gender: 'Female', salary: 5100, city: 'Kandy' },
    { name: 'Tharindu Fernando', age: 26, gender: 'Male', salary: 3800, city: 'Colombo' },
    { name: 'Sanduni Jayawardena', age: 31, gender: 'Female', salary: 4950, city: 'Galle' }
  ];

  const result = await Person.insertMany(peopleWithCities);
  console.log('Inserted records with city field:', result.length);
}

// Portfolio Activity Task 3: Query and display people from a specific city
async function findByCity(targetCity) {
  const docs = await Person.find({ city: targetCity })
    .select('name age gender salary city');

  console.log(`People living in ${targetCity}:`);
  docs.forEach(doc => {
    console.log(`${doc.name} | Age: ${doc.age} | Salary: ${doc.salary} | City: ${doc.city}`);
  });
}

// Main execution controller
async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to ${MONGO_URI}`);

    // Base Tutorial CRUD Operations
    await insertOne();
    await insertMany();
    await findAll();
    await findFemalesOver30();
    await countDocuments();
    await deleteManyPersons();
    await updateManyPersons();

    // Portfolio Activity Operations
    await insertRecordsWithCity();
    await findByCity('Colombo');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

main();