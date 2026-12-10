import {
  getRandomInteger,
  getRandomArrayElement,
  createIdGenerator,
} from './util.js';

const PHOTO_COUNT = 25;
const AVATAR_MIN_COUNT = 1;
const AVATAR_MAX_COUNT = 6;
const LIKE_MIN_COUNT = 15;
const LIKE_MAX_COUNT = 200;
const COMMENT_MIN_COUNT = 0;
const COMMENT_MAX_COUNT = 30;

const NAMES = [
  'Иван',
  'Мария',
  'Петр',
  'Анна',
  'Сергей',
  'Владимир'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо.Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра.В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают.Как можно было поймать такой неудачный момент?!'
];
const DESCRIPTIONS = [
  'Вид на пляж)',
  'По дороге на пляж)',
  'Мой вкусный и веселый обед)',
  'Шикарный черный спорткар',
  'Поймать рейс за хвост)',
  'Мой идеальный завтрак!'
];

const generateCommentId = createIdGenerator();

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomInteger(AVATAR_MIN_COUNT, AVATAR_MAX_COUNT)}.svg`,
  message: getRandomArrayElement(MESSAGES),
  name: getRandomArrayElement(NAMES),
});

const generatePhotoId = createIdGenerator();

const createPhoto = () => {
  const id = generatePhotoId();

  return {
    id: id,
    url: `photos/${id}.jpg`,
    description: getRandomArrayElement(DESCRIPTIONS),
    likes: getRandomInteger(LIKE_MIN_COUNT, LIKE_MAX_COUNT),
    comments: Array.from({ length: getRandomInteger(COMMENT_MIN_COUNT, COMMENT_MAX_COUNT) }, createComment),
  };
};

const createPhotos = () => Array.from({ length: PHOTO_COUNT }, createPhoto);
createPhotos();

export { createPhotos };
