import { isEscapeKey, toggleClass } from './util.js';

const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureCancel = bigPicture.querySelector('.big-picture__cancel');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const socialLikesCount = bigPicture.querySelector('.likes-count');
const commentShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentTotalCount = bigPicture.querySelector('.social__comment-total-count');
const commentList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentList.querySelector('.social__comment');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentLoader = bigPicture.querySelector('.comments-loader');

let commentsShown = 0;
let currentComments = [];

const toggleModal = () => {
  toggleClass(bigPicture, 'hidden');
  toggleClass(document.body, 'modal-open');
};

const createComment = (comment) => {
  const { avatar, name, message } = comment;
  const commentElement = commentTemplate.cloneNode(true);
  const commentImg = commentElement.querySelector('.social__picture');
  commentImg.src = avatar;
  commentImg.alt = name;
  commentElement.querySelector('.social__text').textContent = message;
  return commentElement;
};

const renderComments = () => {
  commentsShown += COMMENTS_STEP;

  if (commentsShown >= currentComments.length) {
    commentLoader.classList.add('hidden');
    commentsShown = currentComments.length;
  } else {
    commentLoader.classList.remove('hidden');
  }

  const commentsFragment = document.createDocumentFragment();
  const commentsToShow = currentComments.slice(0, commentsShown);
  commentsToShow.forEach((comment) => {
    const commentElement = createComment(comment);
    commentsFragment.appendChild(commentElement);
  });

  commentList.innerHTML = '';
  commentList.appendChild(commentsFragment);
  commentShownCount.textContent = commentsShown;
  commentTotalCount.textContent = currentComments.length;
};

const renderBigPicture = (photo) => {
  const { url, description, likes } = photo;
  bigPictureImg.src = url;
  bigPictureImg.alt = description;
  socialCaption.textContent = description;
  socialLikesCount.textContent = likes;
};

const closeBigPicture = () => {
  toggleModal();
  document.removeEventListener('keydown', onDocumentEscKeydown);
  commentsShown = 0;
};

function onDocumentEscKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  renderBigPicture(photo);
  currentComments = photo.comments;
  renderComments();
  toggleModal();
  commentCount.classList.remove('hidden');
  document.addEventListener('keydown', onDocumentEscKeydown);
};

bigPictureCancel.addEventListener('click', () => {
  closeBigPicture();
});

commentLoader.addEventListener('click', () => {
  renderComments();
});

export { openBigPicture };
