
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { AppController } from './controller/AppController.js';
import { AuthService } from './services/AuthService.js';
import { GroupManager } from './services/GroupManager.js';
import { courses } from './data/courses.js';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const webDirectory = path.join(currentDirectory, 'web');

const auth = new AuthService();
const manager = new GroupManager();
const controller = new AppController(auth, manager);

for (const course of courses) {
  manager.addCourse(course);
}

function sendJSON(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json'
  });
  response.end(JSON.stringify(data));
}

async function readBody(request) {
  let body = '';

  for await (const chunk of request) {
    body += chunk;

    if (body.length > 100000) {
      throw new Error('Request is too large');
    }
  }

  return body ? JSON.parse(body) : {};
}

function getStudentData(student) {
  return {
    name: student.name,
    email: student.email
  };
}

function getGroupData(group) {
  return {
    id: group.id,
    name: group.name,
    course: {
      code: group.course.code,
      title: group.course.title
    },
    maxMembers: group.maxMembers,
    members: group.members.map(member => ({
      name: member.name,
      email: member.email
    })),
    closed: group.isClosed()
  };
}

async function serveFile(request, response, pathname) {
  const requestedPath = pathname === '/'
    ? 'index.html'
    : decodeURIComponent(pathname.slice(1));

  const filePath = path.resolve(webDirectory, requestedPath);

  if (!filePath.startsWith(webDirectory + path.sep)) {
    sendJSON(response, 403, { error: 'Access denied' });
    return;
  }

  try {
    const content = await readFile(filePath);
    const extension = path.extname(filePath);

    const contentTypes = {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'text/javascript'
    };

    response.writeHead(200, {
      'Content-Type': contentTypes[extension] || 'application/octet-stream'
    });

    response.end(content);
  } catch {
    sendJSON(response, 404, { error: 'File not found' });
  }
}

async function handleRequest(request, response) {
  const url = new URL(request.url, 'http://localhost:3000');
  const pathname = url.pathname;
  const method = request.method;

  if (method === 'GET' && !pathname.startsWith('/api/')) {
    await serveFile(request, response, pathname);
    return;
  }

  try {
    const body = method === 'POST' ? await readBody(request) : {};

    if (method === 'POST' && pathname === '/api/register') {
      controller.register(body.name, body.email, body.password);
      sendJSON(response, 201, { message: 'Registration successful' });
      return;
    }

    if (method === 'POST' && pathname === '/api/login') {
      const student = controller.login(body.email, body.password);
      sendJSON(response, 200, {
        message: 'Login successful',
        student: getStudentData(student)
      });
      return;
    }

    if (method === 'POST' && pathname === '/api/logout') {
      controller.logout();
      sendJSON(response, 200, { message: 'Logged out' });
      return;
    }

    if (method === 'GET' && pathname === '/api/courses') {
      sendJSON(response, 200, {
        courses: courses.map(course => ({
          code: course.code,
          title: course.title
        }))
      });
      return;
    }

    if (method === 'POST' && pathname === '/api/groups') {
      const group = controller.createGroup(
        body.courseCode,
        body.name,
        body.maxMembers
      );

      sendJSON(response, 201, {
        message: 'Group created',
        group: getGroupData(group)
      });
      return;
    }

    if (method === 'GET' && pathname === '/api/groups') {
      const courseCode = url.searchParams.get('courseCode');

      const groups = controller.browseGroups(courseCode);
      sendJSON(response, 200, {
        groups: groups.map(getGroupData)
      });
      return;
    }

    if (method === 'GET' && pathname === '/api/groups/with-space') {
      const groups = controller.browseGroupsWithSpace();
      sendJSON(response, 200, {
        groups: groups.map(getGroupData)
      });
      return;
    }

    if (method === 'GET' && pathname === '/api/groups/mine') {
      const groups = controller.getMyGroups();
      sendJSON(response, 200, {
        groups: groups.map(getGroupData)
      });
      return;
    }

    const groupAction = pathname.match(
      /^\/api\/groups\/(\d+)\/(join|leave|sessions)$/
    );

    if (groupAction) {
      const groupId = Number(groupAction[1]);
      const action = groupAction[2];

      if (method === 'POST' && action === 'join') {
        controller.joinGroup(groupId);
        sendJSON(response, 200, { message: 'Joined group' });
        return;
      }

      if (method === 'POST' && action === 'leave') {
        controller.leaveGroup(groupId);
        sendJSON(response, 200, { message: 'Left group' });
        return;
      }

      if (method === 'POST' && action === 'sessions') {
        const session = controller.addSession(
          groupId,
          new Date(body.start),
          body.location
        );

        sendJSON(response, 201, {
          message: 'Session added',
          session
        });
        return;
      }
    }

    if (method === 'GET' && pathname === '/api/notifications') {
      const notifications = controller.getNotifications();
      sendJSON(response, 200, { notifications });
      return;
    }

    sendJSON(response, 404, { error: 'Route not found' });
  } catch (error) {
    sendJSON(response, 400, {
      error: error.message || 'Something went wrong'
    });
  }
}

const server = http.createServer((request, response) => {
  handleRequest(request, response).catch(error => {
    sendJSON(response, 500, {
      error: error.message || 'Internal server error'
    });
  });
});

server.listen(3000, () => {
  console.log('Study Group App running at http://localhost:3000');
});
