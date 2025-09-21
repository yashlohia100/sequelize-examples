import { DataTypes, Model, Sequelize } from 'sequelize';

// Connecting to the database
const sequelize = new Sequelize('mytestdb', 'root', 'yash1234', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

// Testing the connection
sequelize.authenticate().then(() => {
  console.log('Successfully connected to database.');
});

// Create User model by extending Model
class User extends Model {
  static classLevelMethod() {
    return 'foo';
  }

  instanceLevelMethod() {
    return 'bar';
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

User.init(
  {
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
    },
  },
  {
    sequelize,
    modelName: 'User',
  }
);

(async () => {
  await sequelize.sync({ force: true });

  console.log(User.classLevelMethod()); // 'foo'

  const user1 = await User.create({ firstName: 'Jane', lastName: 'Doe' });

  console.log(user1.instanceLevelMethod()); // 'bar'
  console.log(user1.getFullName()); // 'Jane Doe'
})();
