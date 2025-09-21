import { DataTypes, Sequelize } from 'sequelize';

// Connecting to the database
const sequelize = new Sequelize('mytestdb', 'root', 'yash1234', {
  host: 'localhost',
  dialect: 'mysql',
});

// Testing the connection
sequelize.authenticate().then(() => {
  console.log('Successfully connected to database.');
});

// Define Person model
const Person = sequelize.define('Person', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
  },
});

// Define Passport model
const Passport = sequelize.define('Passport', {
  passportNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  issueDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  nationality: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// Creating one-to-one relationship
// Person.hasOne(Passport);
// Passport.belongsTo(Person);

// A person can exist without a passport but a passport cannot exist without a person
Person.hasOne(Passport, {
  foreignKey: {
    allowNull: false,
  },
});
Passport.belongsTo(Person);

(async () => {
  await sequelize.sync({ force: true });

  const person1 = await Person.create({ name: 'John Doe' });
  const person2 = await Person.create({ name: 'Jane Doe' });

  const passport1 = await Passport.create({
    passportNumber: 'P001',
    issueDate: '2025-01-02',
    nationality: 'UK',
    PersonId: 1, // Mendatory to give because we disallowed NULL values
    // PersonId: 3, // Gives error because there is no person with id equal to 3
  });
})();
