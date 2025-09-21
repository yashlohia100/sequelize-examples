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

// Define movie model
const Movie = sequelize.define('Movie', {
  name: DataTypes.STRING,
});

// Define actor model
const Actor = sequelize.define('Actor', {
  name: DataTypes.STRING,
});

// many-to-many relationship
// Create a junction table that keeps track of associations
Movie.belongsToMany(Actor, { through: 'ActorMovies' });
Actor.belongsToMany(Movie, { through: 'ActorMovies' });

(async () => {
  await sequelize.sync({ force: true });

  const movie1 = await Movie.create({ name: 'Galaxy' });
  const movie2 = await Movie.create({ name: 'Action' });

  const actor1 = await Actor.create({ name: 'John' });
  const actor2 = await Actor.create({ name: 'Jane' });

  await sequelize.models.ActorMovies.create({ MovieId: 1, ActorId: 1 });
  await sequelize.models.ActorMovies.create({ MovieId: 1, ActorId: 2 });
  await sequelize.models.ActorMovies.create({ MovieId: 2, ActorId: 2 });
})();
