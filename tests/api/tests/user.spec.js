import { test, expect } from "@playwright/test";
import { UserService } from "../services/user.service";

//Generators
import generators from "../fixtures/generators";

//schema validator
import {
  invalidEmailSchema,
  invalidPasswordSchema,
  registerSuccessSchema,
} from "../fixtures/schemas";

test.describe("User API", () => {
  test("should be able to create a user successfully", async ({ request }) => {
    //Arrange
    const user = new UserService(request);
    const payload = generators.validUser();

    //Act
    const response = await user.createUser(payload);

    //Assert
    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body._id).toBeTruthy();
    expect(body.token).toBeTruthy();
  });

  test("should be able to create a user successfully and validate schema", async ({
    request,
  }) => {
    const user = new UserService(request);
    const payload = generators.validUser();

    const response = await user.createUser(payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    //validate schema
    const parsed = registerSuccessSchema.safeParse(body);

    expect(parsed.success).toBe(true);

    console.log(parsed.data);
  });

  test("should not be able to create user with invalid email and validate schema", async ({
    request,
  }) => {
    const userService = new UserService(request);
    const payload = generators.invalidEmailUser();

    const response = await userService.createUser(payload);

    // status
    expect(response.status()).toBe(422);

    const body = await response.json();

    // schema validation
    const parsed = invalidEmailSchema.safeParse(body);
    expect(parsed.success).toBe(true);

    // mensagem específica
    expect(body.errors).toContain("Insira um e-mail válido!");
    console.log(parsed.data);
  });

  test("should not be able to create user with short password and validate schema", async ({
    request,
  }) => {
    const userService = new UserService(request);
    const payload = generators.shortPasswordUser();

    const response = await userService.createUser(payload);

    // status
    expect(response.status()).toBe(422);

    const body = await response.json();

    // schema validation
    const parsed = invalidPasswordSchema.safeParse(body);
    expect(parsed.success).toBe(true);

    // mensagem específica
    expect(body.errors).toContain(
      "A senha precisa ter no mínimo 5 caracteres!"
    );
    expect(body.errors).toContain("A confirmação de senha é obrigatória!");
    expect(body.errors).toContain("As senhas devem ser iguais");

    console.log(parsed.data);
  });
});
