import { DataTypes, Sequelize } from 'sequelize';

// Connecting to the database
const sequelize = new Sequelize('mytestdb', 'root', 'yash1234', {
  host: 'localhost',
  dialect: 'mysql',
});

// Testing the connection
sequelize
  .authenticate()
  .then(() => {
    console.log('Successfully connected to database.');
  })
  .catch((err) => {
    console.log('Error connecting to database.', err);
  });

// Defining the model
const User = sequelize.define('User', {
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
  },
});

console.log(User === sequelize.models.User);

// Creating table in database
// User.sync().then(() => {
//   console.log('User model synchronized successfully.');
// });

(async () => {
  // Synchronizing all models (re-create all tables)
  await sequelize.sync({ force: true });
  console.log('All models synchronized successfully.');

  // Creating an instance
  const user1 = User.build({ firstName: 'John', lastName: 'Doe' });
  await user1.save();

  const user2 = await User.create({ firstName: 'Jane', lastName: 'Doe' });
  console.log(user2.toJSON());

  // Updating an instance
  const user3 = await User.create({ firstName: 'Charlie' });
  console.log(user3.firstName);
  user3.firstName = 'Bob';
  user3.lastName = 'Williams';
  await user3.save();

  const user4 = await User.create({ firstName: 'Mary' });
  console.log(user4.firstName);
  await user4.update({ firstName: 'Alice' });

  // Deleting an instance
  const user5 = await User.create({ firstName: 'Tempuser' });
  console.log(user5.firstName);
  await user5.destroy();

  // Find all users
  const users = await User.findAll();
  console.log(JSON.stringify(users, null, 2));
})();
