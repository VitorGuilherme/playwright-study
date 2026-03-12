import { faker } from "@faker-js/faker";
faker.locale = "pt_BR";

const validUser = () => {
  const userPassword = faker.internet.password({ length: 5 });
  
  return {
    name: faker.person.firstName(),
    email: faker.internet.email(),
    password: userPassword,
    confirmPassword: userPassword,
  };
};

const shortPasswordUser = () => {
  return {
    name: faker.person.firstName(),
    email: faker.internet.email(),
    password: faker.internet.password({ length: 3 }),
  };
};

const invalidEmailUser = () => {
  const userPassword = faker.internet.password({ length: 5 });

  return {
    name: faker.person.firstName(),
    email: "invalid-email",
    password: userPassword,
    confirmPassword: userPassword,
  };
};

export default { validUser, shortPasswordUser, invalidEmailUser };
