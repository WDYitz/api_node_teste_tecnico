export class TaskAlreadyExistsError extends Error {
  constructor() {
    super("A similar task already exists");
  }
}

export class TasksNotFoundError extends Error {
  constructor() {
    super("No tasks were found");
  }
}

export class TaskNotFoundError extends Error {
  constructor() {
    super("No task was found for this user");
  }
}

