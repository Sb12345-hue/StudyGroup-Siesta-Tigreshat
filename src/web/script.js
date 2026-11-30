
const message = document.getElementById('message');
const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

function showMessage(text) {
  message.textContent = text;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

async function loadCourses() {
  const data = await request('/api/courses');

  const selects = [
    document.getElementById('course-select'),
    document.getElementById('browse-course')
  ];

  selects.forEach(select => {
    select.innerHTML = '<option value="">Select a course</option>';

    data.courses.forEach(course => {
      const option = document.createElement('option');
      option.value = course.code;
      option.textContent = `${course.code} - ${course.title}`;
      select.appendChild(option);
    });
  });
}

function showApp(student) {
  authSection.hidden = true;
  appSection.hidden = false;
  document.getElementById('welcome-message').textContent =
    `Welcome, ${student.name || student.email || 'Student'}!`;

  loadCourses().catch(error => showMessage(error.message));
  loadMyGroups();
  loadNotifications();
}

document.getElementById('register-button').addEventListener('click', async () => {
  try {
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;

    await request('/api/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });

    showMessage('Registration successful. You can now log in.');
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('login-button').addEventListener('click', async () => {
  try {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const data = await request('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    showMessage('Login successful.');
    showApp(data.student);
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('logout-button').addEventListener('click', async () => {
  try {
    await request('/api/logout', { method: 'POST' });

    appSection.hidden = true;
    authSection.hidden = false;
    showMessage('You have logged out.');
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('create-group-button').addEventListener('click', async () => {
  try {
    const courseCode = document.getElementById('course-select').value;
    const name = document.getElementById('group-name').value.trim();
    const maxMembers = Number(document.getElementById('group-size').value);

    await request('/api/groups', {
      method: 'POST',
      body: JSON.stringify({ courseCode, name, maxMembers })
    });

    showMessage('Study group created successfully.');
    document.getElementById('group-name').value = '';
    document.getElementById('group-size').value = '';

    await loadMyGroups();
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('browse-button').addEventListener('click', async () => {
  try {
    const courseCode = document.getElementById('browse-course').value;

    if (!courseCode) {
      throw new Error('Please select a course.');
    }

    const data = await request(
      `/api/groups?courseCode=${encodeURIComponent(courseCode)}`
    );

    displayGroups(data.groups, 'groups-list');
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('space-button').addEventListener('click', async () => {
  try {
    const data = await request('/api/groups/with-space');
    displayGroups(data.groups, 'groups-list');
  } catch (error) {
    showMessage(error.message);
  }
});

async function loadMyGroups() {
  try {
    const data = await request('/api/groups/mine');
    displayGroups(data.groups, 'my-groups-list', true);
  } catch (error) {
    showMessage(error.message);
  }
}

function displayGroups(groups, containerId, isMyGroups = false) {
  const container = document.getElementById(containerId);

  if (!groups || groups.length === 0) {
    container.textContent = 'No study groups found.';
    return;
  }

  container.innerHTML = groups.map(group => {
    const courseCode = group.course?.code || group.courseCode || '';
    const memberCount = group.members?.length ?? 0;
    const closed = group.closed === true;
    const full = memberCount >= group.maxMembers;

    let actions = '';

    if (isMyGroups) {
      actions = `<button data-action="leave" data-id="${escapeHTML(group.id)}">Leave group</button>`;
    } else if (!closed && !full) {
      actions = `<button data-action="join" data-id="${escapeHTML(group.id)}">Join group</button>`;
    }

    return `
      <div class="group-card">
        <h4>${escapeHTML(group.name)}</h4>
        <p>Group ID: ${escapeHTML(group.id)}</p>
        <p>Course: ${escapeHTML(courseCode)}</p>
        <p>Members: ${memberCount} / ${escapeHTML(group.maxMembers)}</p>
        <p>Status: ${closed ? 'Closed' : full ? 'Full' : 'Open'}</p>
        ${actions}
      </div>
    `;
  }).join('');
}

document.getElementById('groups-list').addEventListener('click', handleGroupAction);
document.getElementById('my-groups-list').addEventListener('click', handleGroupAction);

async function handleGroupAction(event) {
  const button = event.target.closest('button[data-action]');

  if (!button) return;

  try {
    const groupId = button.dataset.id;
    const action = button.dataset.action;

    await request(`/api/groups/${encodeURIComponent(groupId)}/${action}`, {
      method: 'POST'
    });

    showMessage(action === 'join' ? 'You joined the group.' : 'You left the group.');

    await loadMyGroups();
  } catch (error) {
    showMessage(error.message);
  }
}

document.getElementById('add-session-button').addEventListener('click', async () => {
  try {
    const groupId = document.getElementById('session-group-id').value;
    const date = document.getElementById('session-date').value;
    const location = document.getElementById('session-location').value.trim();

    if (!groupId || !date || !location) {
      throw new Error('Please complete all session fields.');
    }

    await request(`/api/groups/${encodeURIComponent(groupId)}/sessions`, {
      method: 'POST',
      body: JSON.stringify({
        start: new Date(date).toISOString(),
        location
      })
    });

    showMessage('Study session added successfully.');
    await loadNotifications();
  } catch (error) {
    showMessage(error.message);
  }
});

async function loadNotifications() {
  try {
    const data = await request('/api/notifications');
    const container = document.getElementById('notifications-list');

    if (!data.notifications || data.notifications.length === 0) {
      container.textContent = 'No notifications yet.';
      return;
    }

    container.innerHTML = data.notifications.map(notification => `
      <div class="group-card">
        ${escapeHTML(notification.message || notification)}
      </div>
    `).join('');
  } catch (error) {
    showMessage(error.message);
  }
}
