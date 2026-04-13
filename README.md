# Checkpoint MongoDB

Ce workspace contient un script `mongosh` qui exécute toutes les opérations CRUD demandées.

## Fichiers

- `crud-contact.js` : script complet pour créer la base `contact`, remplir `contactlist`, exécuter les requêtes, faire la mise à jour et la suppression.

## Lancer le script

Dans un terminal où `mongosh` est installé et où votre serveur MongoDB tourne :

```powershell
mongosh .\crud-contact.js
```

Si vous préférez entrer les commandes manuellement :

```javascript
use("contact")

db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
])

db.contactlist.find()
db.contactlist.findOne({ _id: ObjectId("REMPLACE_PAR_UN_ID_REEL") })
db.contactlist.find({ age: { $gt: 18 } })
db.contactlist.find({
  age: { $gt: 18 },
  $or: [{ lastName: /ah/i }, { firstName: /ah/i }]
})
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
)
db.contactlist.deleteMany({ age: { $lt: 5 } })
db.contactlist.find()
```

## Captures d'ecran a prendre

Prenez au minimum ces captures :

1. La sortie de `db.contactlist.find()` apres l'insertion.
2. La sortie de `db.contactlist.findOne({ _id: ... })`.
3. La sortie de `db.contactlist.find({ age: { $gt: 18 } })`.
4. La sortie de la requete avec `age > 18` et `ah`.
5. La sortie apres `updateOne(...)` montrant `Anis`.
6. La sortie apres `deleteMany({ age: { $lt: 5 } })`.
7. La liste finale des contacts.
