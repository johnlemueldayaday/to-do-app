// ===== Global Application State =====
const AppState = {
    currentUser: null,
    tasks: [],
    activities: [],
    posts: [],
    stats: {
        todayTasks: 0,
        todayActivities: 0,
        currentStreak: 0,
        totalTasksCompleted: 0,
        totalActivitiesLogged: 0,
        totalPosts: 0,
        totalDistance: 0,
        totalDuration: 0,
        longestStreak: 0
    }
};

// ===== Icon Library =====
const Icons = {
    achievement: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    task: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    activity: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    thought: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>`,
    streak: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    locked: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    run: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4v.01"/><path d="M13 13.5V11l-3-2.5-3.5 3"/><path d="m11 20-3.5-3.5"/><path d="m11.5 11.5 2.5 2 3.5-1.5"/><path d="M15.5 17h1.5"/><path d="M2 20h2"/><path d="M5 14h1"/><path d="M6 20h1"/><path d="M9 13.5V11l3-1.5 2 1.5.5 2.5"/><path d="m9 20 2-4"/></svg>`,
    bike: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,
    swim: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 6 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2"/><path d="m2 12 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2"/><path d="m2 18 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2"/></svg>`,
    gym: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6.5 6.5 11 11"/><path d="m11.8 11.7 1.4-1.4"/><path d="m13.7 13.8 1.4-1.4"/><path d="m11.9 14 3.6-3.6"/><path d="m3 21 6-6"/><path d="m15 9 6-6"/><path d="M3.8 15.8 8.2 20.2"/><path d="m15.8 3.8 4.4 4.4"/></svg>`,
    walk: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 4 1 1"/><path d="M14.8 5.6a1.4 1.4 0 0 1-1.8.8 1.4 1.4 0 0 1-.8-1.8 1.4 1.4 0 0 1 1.8-.8 1.4 1.4 0 0 1 .8 1.8z"/><path d="M8 12.5V11l4-1.5 2 1.5-.5 3.5"/><path d="m8 20 2-4"/><path d="m12 12 1.5 5.5L16 20"/></svg>`,
    yoga: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/><path d="M5 7c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2"/><path d="M12 12c2.2 0 4-1.8 4-4H8c0 2.2 1.8 4 4 4z"/><path d="m19 17-2.5-3.5L12 16l-4.5-2.5L5 17"/><path d="M12 21v-5"/></svg>`,
    other: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    delete: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`
};

// ===== Utility Functions =====
const Utils = {
    getInitials(name) {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    },

    formatTime(date) {
        const now = new Date();
        const diff = Math.floor((now - date) / 1000); // seconds

        if (diff < 60) return 'Just now';
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
        return date.toLocaleDateString();
    },

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    saveToStorage() {
        if (!AppState.currentUser) return;
        localStorage.setItem(`taskFlowData_${AppState.currentUser}`, JSON.stringify({
            currentUser: AppState.currentUser,
            tasks: AppState.tasks,
            activities: AppState.activities,
            // posts are now saved globally
            stats: AppState.stats
        }));
    },

    saveGlobalPosts() {
        localStorage.setItem('taskFlowAllPosts', JSON.stringify(AppState.posts));
    },

    loadGlobalPosts() {
        const data = localStorage.getItem('taskFlowAllPosts');
        return data ? JSON.parse(data) : [];
    },

    loadFromStorage() {
        if (!AppState.currentUser) return;

        // Load user specific data
        const data = localStorage.getItem(`taskFlowData_${AppState.currentUser}`);
        if (data) {
            const parsed = JSON.parse(data);
            AppState.tasks = parsed.tasks || [];
            AppState.activities = parsed.activities || [];
            AppState.stats = parsed.stats || AppState.stats;
        } else {
            AppState.stats = {
                todayTasks: 0,
                todayActivities: 0,
                currentStreak: 0,
                totalTasksCompleted: 0,
                totalActivitiesLogged: 0,
                totalPosts: 0,
                totalDistance: 0,
                totalDuration: 0,
                longestStreak: 0
            };
        }

        // Load global posts
        AppState.posts = this.loadGlobalPosts();
    },

    resetState() {
        AppState.tasks = [];
        AppState.activities = [];
        AppState.posts = [];
        AppState.stats = {
            todayTasks: 0,
            todayActivities: 0,
            currentStreak: 0,
            totalTasksCompleted: 0,
            totalActivitiesLogged: 0,
            totalPosts: 0,
            totalDistance: 0,
            totalDuration: 0,
            longestStreak: 0
        };
    }
};

// ===== Authentication System =====
const AuthCheck = {
    init() {
        const currentUser = localStorage.getItem('taskFlowUser');

        if (!currentUser) {
            window.location.href = 'login.html';
            return false;
        }

        AppState.currentUser = currentUser;
        Utils.loadFromStorage();

        const userNameEl = document.getElementById('userName');
        const userInitialsEl = document.getElementById('userInitials');

        if (userNameEl) userNameEl.textContent = AppState.currentUser;
        if (userInitialsEl) userInitialsEl.textContent = Utils.getInitials(AppState.currentUser);

        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.logout.bind(this));
        }

        return true;
    },

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('taskFlowUser');
            window.location.href = 'login.html';
        }
    }
};

// ===== Login System =====
const LoginSystem = {
    init() {
        const currentUser = localStorage.getItem('taskFlowUser');
        if (currentUser) {
            window.location.href = 'feed.html';
            return;
        }

        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', this.handleLogin.bind(this));
        }
    },

    handleLogin(e) {
        e.preventDefault();
        const nameInput = document.getElementById('nameInput');
        const name = nameInput.value.trim();

        if (name) {
            localStorage.setItem('taskFlowUser', name);
            window.location.href = 'feed.html';
        }
    }
};

// ===== Feed System =====
const FeedSystem = {
    init() {
        const sharePostBtn = document.getElementById('sharePostBtn');
        if (sharePostBtn) {
            sharePostBtn.addEventListener('click', this.createPost.bind(this));
        }

        const postInput = document.getElementById('postInput');
        if (postInput) {
            postInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                    this.createPost();
                }
            });
        }

        this.renderFeed();
        this.updateQuickStats();
    },

    createPost() {
        const postInput = document.getElementById('postInput');
        const postCategory = document.getElementById('postCategory');
        const content = postInput.value.trim();
        const category = postCategory.value;

        if (!content) {
            alert('Please enter some content!');
            return;
        }

        const post = {
            id: Utils.generateId(),
            author: AppState.currentUser,
            content: content,
            category: category,
            timestamp: new Date(),
            likes: 0
        };

        AppState.posts.unshift(post);
        AppState.stats.totalPosts++;

        // Save global posts
        Utils.saveGlobalPosts();
        // Save user stats
        Utils.saveToStorage();

        postInput.value = '';
        this.renderFeed();
        this.updateQuickStats();
    },

    renderFeed() {
        const feedPosts = document.getElementById('feedPosts');
        if (!feedPosts) return;

        if (AppState.posts.length === 0) {
            feedPosts.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">${Icons.thought}</div>
                    <h3>No posts yet</h3>
                    <p>Share your first achievement or thought above!</p>
                </div>
            `;
            return;
        }

        feedPosts.innerHTML = AppState.posts.map(post => `
            <div class="post-card card">
                <div class="post-header">
                    <div class="post-author">
                        <div class="author-avatar">${Utils.getInitials(post.author)}</div>
                        <div class="author-info">
                            <div class="author-name">${post.author}</div>
                            <div class="post-time">${Utils.formatTime(new Date(post.timestamp))}</div>
                        </div>
                    </div>
                    <div class="post-category">${Icons[post.category]} <span>${post.category}</span></div>
                </div>
                <div class="post-content">${post.content}</div>
                <div class="post-actions">
                    <button class="post-action-btn" onclick="FeedSystem.likePost('${post.id}')">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="${post.likes > 0 ? '#ef4444' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.505 4.044 3 5.5L12 21l7-7Z"/>
                        </svg>
                        <span>${post.likes}</span>
                    </button>
                </div>
            </div>
        `).join('');
    },

    likePost(postId) {
        const post = AppState.posts.find(p => p.id === postId);
        if (post) {
            post.likes++;
            Utils.saveGlobalPosts();
            this.renderFeed();
        }
    },

    updateQuickStats() {
        const todayTasksEl = document.getElementById('todayTasks');
        const todayActivitiesEl = document.getElementById('todayActivities');
        const currentStreakEl = document.getElementById('currentStreak');

        if (todayTasksEl) todayTasksEl.textContent = AppState.stats.todayTasks;
        if (todayActivitiesEl) todayActivitiesEl.textContent = AppState.stats.todayActivities;
        if (currentStreakEl) currentStreakEl.textContent = AppState.stats.currentStreak;

        // Populate SVG Icons
        const taskIcon = document.getElementById('taskIcon');
        const activityIcon = document.getElementById('activityIcon');
        const streakIcon = document.getElementById('streakIcon');

        if (taskIcon) taskIcon.innerHTML = Icons.task;
        if (activityIcon) activityIcon.innerHTML = Icons.activity;
        if (streakIcon) streakIcon.innerHTML = Icons.streak;
    }
};

// ===== Task System =====
const TaskSystem = {
    init() {
        const addTaskBtn = document.getElementById('addTaskBtn');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', this.addTask.bind(this));
        }

        const taskInput = document.getElementById('taskInput');
        if (taskInput) {
            taskInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addTask();
                }
            });
        }

        this.renderTasks();

        // Populate Header Icons
        const taskHeaders = document.querySelectorAll('.task-icon-color');
        const successHeaders = document.querySelectorAll('.success-color');

        taskHeaders.forEach(el => el.innerHTML = Icons.task);
        successHeaders.forEach(el => el.innerHTML = Icons.task); // Using task icon for completed too
    },

    addTask() {
        const taskInput = document.getElementById('taskInput');
        const priority = document.getElementById('taskPriority').value;
        const text = taskInput.value.trim();

        if (!text) {
            alert('Please enter a task!');
            return;
        }

        const task = {
            id: Utils.generateId(),
            text: text,
            priority: priority,
            completed: false,
            createdAt: new Date()
        };

        AppState.tasks.unshift(task);
        Utils.saveToStorage();

        taskInput.value = '';
        this.renderTasks();
    },

    toggleTask(taskId) {
        const task = AppState.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;

            if (task.completed) {
                AppState.stats.totalTasksCompleted++;
                AppState.stats.todayTasks++;
            } else {
                AppState.stats.totalTasksCompleted--;
                AppState.stats.todayTasks--;
            }

            Utils.saveToStorage();
            this.renderTasks();
        }
    },

    deleteTask(taskId) {
        const task = AppState.tasks.find(t => t.id === taskId);
        if (task && confirm('Delete this task?')) {
            if (task.completed) {
                AppState.stats.totalTasksCompleted--;
                AppState.stats.todayTasks--;
            }

            AppState.tasks = AppState.tasks.filter(t => t.id !== taskId);
            Utils.saveToStorage();
            this.renderTasks();
        }
    },

    renderTasks() {
        const todoList = document.getElementById('todoList');
        const completedList = document.getElementById('completedList');
        const todoCount = document.getElementById('todoCount');
        const completedCount = document.getElementById('completedCount');

        if (!todoList && !completedList) return;

        const incompleteTasks = AppState.tasks.filter(t => !t.completed);
        const completedTasks = AppState.tasks.filter(t => t.completed);

        if (todoCount) todoCount.textContent = incompleteTasks.length;
        if (completedCount) completedCount.textContent = completedTasks.length;

        const priorityColors = {
            'low': 'priority-low',
            'medium': 'priority-medium',
            'high': 'priority-high'
        };

        const renderTaskItem = (task) => `
            <div class="task-item ${task.completed ? 'completed' : ''} ${priorityColors[task.priority]}">
                <input type="checkbox" id="task-${task.id}" ${task.completed ? 'checked' : ''} onchange="TaskSystem.toggleTask('${task.id}')">
                <label for="task-${task.id}">${task.text}</label>
                <button class="delete-btn" onclick="TaskSystem.deleteTask('${task.id}')">
                    ${Icons.delete}
                </button>
            </div>
        `;

        if (todoList) {
            todoList.innerHTML = incompleteTasks.length === 0
                ? `<div class="empty-state-small"><p>No pending tasks!</p></div>`
                : incompleteTasks.map(renderTaskItem).join('');
        }

        if (completedList) {
            completedList.innerHTML = completedTasks.length === 0
                ? `<div class="empty-state-small"><p>No completed tasks yet!</p></div>`
                : completedTasks.map(renderTaskItem).join('');
        }
    }
};

// ===== Activity System =====
const ActivitySystem = {
    init() {
        const logActivityBtn = document.getElementById('logActivityBtn');
        if (logActivityBtn) {
            logActivityBtn.addEventListener('click', this.logActivity.bind(this));
        }

        this.renderActivities();
    },

    logActivity() {
        const name = document.getElementById('activityName').value.trim();
        const type = document.getElementById('activityType').value;
        const duration = parseInt(document.getElementById('activityDuration').value) || 0;
        const distance = parseFloat(document.getElementById('activityDistance').value) || 0;

        if (!name || duration <= 0) {
            alert('Please enter a valid activity name and duration!');
            return;
        }

        const activity = {
            id: Utils.generateId(),
            name: name,
            type: type,
            duration: duration,
            distance: distance,
            timestamp: new Date()
        };

        AppState.activities.unshift(activity);
        AppState.stats.totalActivitiesLogged++;
        AppState.stats.todayActivities++;
        AppState.stats.totalDistance += distance;
        AppState.stats.totalDuration += duration;
        Utils.saveToStorage();

        document.getElementById('activityName').value = '';
        document.getElementById('activityDuration').value = '';
        document.getElementById('activityDistance').value = '';

        this.renderActivities();
    },

    deleteActivity(activityId) {
        const activity = AppState.activities.find(a => a.id === activityId);
        if (activity && confirm('Delete this activity?')) {
            AppState.stats.totalActivitiesLogged--;
            AppState.stats.todayActivities--;
            AppState.stats.totalDistance -= activity.distance;
            AppState.stats.totalDuration -= activity.duration;

            AppState.activities = AppState.activities.filter(a => a.id !== activityId);
            Utils.saveToStorage();
            this.renderActivities();
        }
    },

    renderActivities() {
        const activitiesList = document.getElementById('activitiesList');
        if (!activitiesList) return;

        if (AppState.activities.length === 0) {
            activitiesList.innerHTML = `<div class="empty-state"><div class="empty-icon">${Icons.activity}</div><h3>No activities logged</h3><p>Start tracking your physical activities above!</p></div>`;
            return;
        }

        activitiesList.innerHTML = AppState.activities.map(activity => `
            <div class="activity-card card">
                <div class="activity-header">
                    <div class="activity-icon">${Icons[activity.type] || Icons.other}</div>
                    <div class="activity-info">
                        <h4>${activity.name}</h4>
                        <p class="activity-time">${Utils.formatTime(new Date(activity.timestamp))}</p>
                    </div>
                    <button class="delete-btn" onclick="ActivitySystem.deleteActivity('${activity.id}')">
                        ${Icons.delete}
                    </button>
                </div>
                <div class="activity-stats">
                    <div class="activity-stat"><span class="stat-label">Duration</span><span class="stat-value">${activity.duration} min</span></div>
                    ${activity.distance > 0 ? `<div class="activity-stat"><span class="stat-label">Distance</span><span class="stat-value">${activity.distance} km</span></div>` : ''}
                </div>
            </div>
        `).join('');
    }
};

// ===== Statistics System =====
const StatsSystem = {
    init() {
        this.renderStats();
        this.renderAchievements();
    },

    renderStats() {
        const totalTasksCompletedEl = document.getElementById('totalTasksCompleted');
        const totalActivitiesLoggedEl = document.getElementById('totalActivitiesLogged');
        const totalPostsEl = document.getElementById('totalPosts');

        if (totalTasksCompletedEl) totalTasksCompletedEl.textContent = AppState.stats.totalTasksCompleted;
        if (totalActivitiesLoggedEl) totalActivitiesLoggedEl.textContent = AppState.stats.totalActivitiesLogged;
        if (totalPostsEl) totalPostsEl.textContent = AppState.stats.totalPosts;

        const tasksProgress = document.getElementById('tasksProgress');
        const activitiesProgress = document.getElementById('activitiesProgress');
        const postsProgress = document.getElementById('postsProgress');

        const maxGoal = 100;
        if (tasksProgress) tasksProgress.style.width = `${Math.min((AppState.stats.totalTasksCompleted / maxGoal) * 100, 100)}%`;
        if (activitiesProgress) activitiesProgress.style.width = `${Math.min((AppState.stats.totalActivitiesLogged / maxGoal) * 100, 100)}%`;
        if (postsProgress) postsProgress.style.width = `${Math.min((AppState.stats.totalPosts / maxGoal) * 100, 100)}%`;

        const totalDistanceEl = document.getElementById('totalDistance');
        const totalDurationEl = document.getElementById('totalDuration');
        const longestStreakEl = document.getElementById('longestStreak');

        if (totalDistanceEl) totalDistanceEl.textContent = `${AppState.stats.totalDistance.toFixed(1)} km`;
        if (totalDurationEl) totalDurationEl.textContent = `${AppState.stats.totalDuration} min`;
        if (longestStreakEl) longestStreakEl.textContent = AppState.stats.longestStreak;

        // Populate Summary Icons
        const distIcon = document.getElementById('distIcon');
        const durIcon = document.getElementById('durIcon');
        const streakIconLarge = document.getElementById('streakIconLarge');

        if (distIcon) distIcon.innerHTML = Icons.activity;
        if (durIcon) durIcon.innerHTML = Icons.task;
        if (streakIconLarge) streakIconLarge.innerHTML = Icons.streak;
    },

    renderAchievements() {
        const achievementsGrid = document.getElementById('achievementsGrid');
        if (!achievementsGrid) return;

        const achievements = [
            { id: 'first_task', icon: '🎯', title: 'First Task', desc: 'Complete your first task', unlocked: AppState.stats.totalTasksCompleted >= 1 },
            { id: 'task_master', icon: '✅', title: 'Task Master', desc: 'Complete 10 tasks', unlocked: AppState.stats.totalTasksCompleted >= 10 },
            { id: 'task_legend', icon: '🏆', title: 'Task Legend', desc: 'Complete 50 tasks', unlocked: AppState.stats.totalTasksCompleted >= 50 },
            { id: 'first_activity', icon: '🏃', title: 'First Activity', desc: 'Log your first activity', unlocked: AppState.stats.totalActivitiesLogged >= 1 },
            { id: 'active_lifestyle', icon: '💪', title: 'Active Lifestyle', desc: 'Log 10 activities', unlocked: AppState.stats.totalActivitiesLogged >= 10 },
            { id: 'fitness_guru', icon: '🌟', title: 'Fitness Guru', desc: 'Log 25 activities', unlocked: AppState.stats.totalActivitiesLogged >= 25 },
            { id: 'social_butterfly', icon: '📣', title: 'Social Butterfly', desc: 'Share 5 posts', unlocked: AppState.stats.totalPosts >= 5 },
            { id: 'influencer', icon: '⭐', title: 'Influencer', desc: 'Share 20 posts', unlocked: AppState.stats.totalPosts >= 20 },
            { id: 'marathoner', icon: '🏁', title: 'Marathoner', desc: 'Run 42km total', unlocked: AppState.stats.totalDistance >= 42 },
            { id: 'dedicated', icon: '🔥', title: 'Dedicated', desc: 'Maintain a 7-day streak', unlocked: AppState.stats.currentStreak >= 7 },
            { id: 'unstoppable', icon: '💎', title: 'Unstoppable', desc: 'Maintain a 30-day streak', unlocked: AppState.stats.currentStreak >= 30 },
            { id: 'all_rounder', icon: '🌈', title: 'All-Rounder', desc: 'Complete 10 tasks, 5 activities, and 5 posts', unlocked: AppState.stats.totalTasksCompleted >= 10 && AppState.stats.totalActivitiesLogged >= 5 && AppState.stats.totalPosts >= 5 }
        ];

        achievementsGrid.innerHTML = achievements.map(achievement => `
            <div class="achievement-item ${achievement.unlocked ? '' : 'locked'}">
                <div class="achievement-icon">${achievement.unlocked ? achievement.icon : '🔒'}</div>
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-desc">${achievement.desc}</div>
            </div>
        `).join('');
    }
};

// ===== Entry Point =====
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the login page
    if (document.getElementById('loginForm')) {
        LoginSystem.init();
    } else {
        // Authenticated routes
        if (AuthCheck.init()) {
            // Specific page initializations
            if (document.getElementById('feedPosts')) FeedSystem.init();
            if (document.getElementById('todoList')) TaskSystem.init();
            if (document.getElementById('activitiesList')) ActivitySystem.init();
            if (document.getElementById('achievementsGrid')) StatsSystem.init();
        }
    }
});
