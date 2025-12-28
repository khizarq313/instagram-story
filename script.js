import storiesData from './data.js';

const usersContainer = document.querySelector('.users-profile-container');
const viewer = document.querySelector('.story-viewer');
const storyImage = document.querySelector('.story-image');
const progressContainer = document.querySelector('.progress-container');
const backBtn = document.querySelector('.back-btn');
const avatar = document.querySelector('.story-avatar');
const username = document.querySelector('.story-username');

const tapLeft = document.querySelector('.tap.left');
const tapRight = document.querySelector('.tap.right');

let currentUserIndex = 0;
let storyIndex = 0;
let timer = null;

const STORY_DURATION = 5000;

storiesData.forEach(user => {
  user.stories.forEach(story => {
    story.seen = false;
  });
});

function renderHome() {
  usersContainer.innerHTML = '';

  storiesData.forEach((user, index) => {
    const profile = document.createElement('div');
    profile.className = 'user-profile';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'user-profile-img';
    if (user.viewed) imgWrap.classList.add('viewed');

    imgWrap.innerHTML = `<img src="${user.avatar}">`;

    const name = document.createElement('p');
    name.textContent = user.username;

    profile.appendChild(imgWrap);
    profile.appendChild(name);

    profile.onclick = () => openStory(index);
    usersContainer.appendChild(profile);
  });
}

renderHome();

function openStory(index) {
  currentUserIndex = index;
  const user = storiesData[currentUserIndex];

  const firstUnseenIndex = user.stories.findIndex(story => !story.seen);
  storyIndex = firstUnseenIndex !== -1 ? firstUnseenIndex : user.stories.length - 1;

  viewer.classList.remove('hidden');
  loadStory();
}

function loadStory() {
  clearTimeout(timer);

  const user = storiesData[currentUserIndex];
  const story = user.stories[storyIndex];

  story.seen = true;

  if (user.stories.every(s => s.seen)) {
    user.viewed = true;
  }

  storyImage.src = story.image;
  avatar.src = user.avatar;
  username.textContent = user.username;

  renderProgress();

  timer = setTimeout(nextStory, STORY_DURATION);
}

function renderProgress() {
  progressContainer.innerHTML = '';
  const user = storiesData[currentUserIndex];

  user.stories.forEach((story, i) => {
    const bar = document.createElement('div');
    bar.className = 'progress-bar';

    if (story.seen && i !== storyIndex) {
      bar.style.background = 'white';
    }

    if (i === storyIndex) {
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.animationDuration = `${STORY_DURATION}ms`;
      bar.appendChild(fill);
    }

    progressContainer.appendChild(bar);
  });
}

function nextStory() {
  const user = storiesData[currentUserIndex];

  if (storyIndex < user.stories.length - 1) {
    storyIndex++;
    loadStory();
  } else {
    if (currentUserIndex < storiesData.length - 1) {
      currentUserIndex++;
      const nextUser = storiesData[currentUserIndex];
      const firstUnseenIndex = nextUser.stories.findIndex(story => !story.seen);
      storyIndex = firstUnseenIndex !== -1 ? firstUnseenIndex : 0;
      loadStory();
    } else {
      closeStory();
    }
  }
}

function prevStory() {
  if (storyIndex > 0) {
    storyIndex--;
    loadStory();
    return;
  }

  if (currentUserIndex > 0) {
    currentUserIndex--;
    const prevUser = storiesData[currentUserIndex];
    const lastSeenIndex = prevUser.stories.map(s => s.seen).lastIndexOf(true);
    storyIndex = lastSeenIndex !== -1 ? lastSeenIndex : prevUser.stories.length - 1;
    loadStory();
  }
}

tapRight.onclick = nextStory;
tapLeft.onclick = prevStory;

backBtn.onclick = () => {
  clearTimeout(timer);
  closeStory();
};

function closeStory() {
  viewer.classList.add('hidden');
  renderHome();
}
