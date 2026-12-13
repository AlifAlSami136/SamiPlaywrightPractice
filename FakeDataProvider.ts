import { faker } from '@faker-js/faker';
import { env } from '@root/Utilities/config/env.config';
import { dynamicData } from '@root/Utilities/testData/data.loader';


class FakeDataProvider {
  static unregisteredUsername(): string {
    const { prefix, randomLength } = dynamicData.unregisteredUsername;
    return `${prefix}${faker.string.alphanumeric({ length: randomLength, casing: 'lower' })}`;
  }
}

export const validCredentials = {
  username: env.ADMIN_USERNAME,
  password: env.ADMIN_PASSWORD,
};

export function generateUnregisteredUsername(): string {
  return FakeDataProvider.unregisteredUsername();
}