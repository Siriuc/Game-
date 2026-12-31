// Модуль «Twitch»: считает вырезанные рекламные паузы.
// Сама реклама — в lists/scripts/twitch.js.
CB.whenOn('twitch', () => document.addEventListener('cb-twitch-ad', () => CB.count('twitch')));
