export class UserAlreadyExistsError extends Error {
  constructor() {
    super("User already exists");
  }
}

export class UsersNotFoundError extends Error {
  constructor() {
    super("No users were found");
  }
}

export class UserNotFoundError extends Error {
  constructor() {
    super("No user was found");
  }
}

