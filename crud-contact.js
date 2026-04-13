use("contact");

db.contactlist.deleteMany({});

db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
]);

print("1. Toute la liste des contacts");
db.contactlist.find().forEach(doc => printjson(doc));

const oneContact = db.contactlist.findOne({ lastName: "Ben", firstName: "Moris" });

print("\n2. Une seule personne en utilisant son ID");
printjson(db.contactlist.findOne({ _id: oneContact._id }));

print("\n3. Contacts ayant un age > 18");
db.contactlist.find({ age: { $gt: 18 } }).forEach(doc => printjson(doc));

print('\n4. Contacts ayant un age > 18 et dont le nom contient "ah"');
db.contactlist.find({
  age: { $gt: 18 },
  $or: [
    { lastName: /ah/i },
    { firstName: /ah/i }
  ]
}).forEach(doc => printjson(doc));

print('\n5. Changer le prenom du contact "Kefi Seif" en "Kefi Anis"');
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);
printjson(db.contactlist.findOne({ lastName: "Kefi" }));

print("\n6. Supprimer les contacts qui ont moins de 5 ans");
db.contactlist.deleteMany({ age: { $lt: 5 } });

print("\n7. Liste finale des contacts");
db.contactlist.find().forEach(doc => printjson(doc));
