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

// Define Team model
const Team = sequelize.define('Team', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  color: {
    type: DataTypes.STRING,
    defaultValue: 'blue',
  },
});

// Define Player model
const Player = sequelize.define('Player', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  score: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
});

// Creating one-to-many relationship
// Team has many players, but a player can only belong to one team
// A team can exist without a player and a player can also exist without a team
Team.hasMany(Player);
Player.belongsTo(Team);

(async () => {
  await sequelize.sync({ force: true });

  const team1 = await Team.create({ name: 'Team red', color: 'red' });
  const team2 = await Team.create({ name: 'Team blue' });

  const player1 = await Player.create({ name: 'John', score: 100, TeamId: 1 });
  const player2 = await Player.create({ name: 'Jane', score: 120, TeamId: 2 });
  const player3 = await Player.create({ name: 'Charlie', TeamId: 1 });
  const player4 = await Player.create({ name: 'Bob' });
})();
