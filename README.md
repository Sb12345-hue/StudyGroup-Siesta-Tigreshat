# Study Group App

SWEN383 Software Design Principles and Patterns, Project Part 2
Team Siesta/Tigreshat: Artesa Qela, Dea Lika, Era Saqipi, Sibora Berisha

A console app that helps university students find, join and organise study groups
for their courses. It demonstrates three design patterns: Simple Factory
(`GroupFactory`), Observer (`GroupObserver`) and Strategy (`GroupFilter`).

## Requirements

Node.js 20 or newer. There is nothing to install: no frameworks and no dependencies.

## Run

```bash
npm start     # console menu
npm test      # all tests (built-in node --test)
```

## Structure

```
src/
  controller/AppController.js   entry point for the UI
  services/                     AuthService, GroupManager, GroupFactory
  domain/                       Student, StudyGroup, Course, StudySession
  observers/                    GroupObserver (interface), LoggingObserver
  filters/                      GroupFilter (interface), CourseFilter, HasSpaceFilter, DayFilter
  data/courses.js               courses loaded at startup
  cli.js                        console menu
test/                           one test file per class
docs/uml/                       PlantUML class and sequence diagrams
```

## How the UML maps to JavaScript

| UML | JavaScript |
|---|---|
| `<<interface>>` | a base class whose method throws "Not implemented"; concrete classes `extend` it |
| `-` private member | `#` private field or method |
| `number`, `string`, `Date`, `T[]` | the built-in JavaScript types |
| "only GroupFactory creates groups" | `StudyGroup.js` exports a key that only `GroupFactory.js` imports |

Errors are thrown as `Error` objects with a clear message. `AppController` lets them
pass up, and the console menu prints the message.

## Who owns what

| Member | Slice |
|---|---|
| Sibora | Project setup, `AuthService`, `Student`, `AppController`, final class diagram, Sequence 5 |
| Dea | Simple Factory: `GroupFactory`, `Course`, course data, `GroupManager` create/find, `cli.js` |
| Era | Observer: `StudyGroup`, `GroupObserver`, `Student.update()`, `LoggingObserver` |
| Artesa | Strategy: `GroupFilter`, `CourseFilter`, `HasSpaceFilter`, `DayFilter`, browse |
