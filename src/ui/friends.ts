import { save } from '../core/store';
/** Kenney's Cube Pets (CC0), in the order they join the child. */
export const FRIENDS = ['bunny', 'elephant', 'chick', 'tiger', 'monkey', 'cow', 'parrot', 'fox', 'panda', 'lion', 'cat', 'bee', 'giraffe', 'mouse', 'dog', 'penguin', 'deer', 'fish', 'koala', 'goat', 'zebra', 'squirrel', 'unicorn', 'buffalo', 'crab', 'mallard', 'hamster', 'polar', 'caterpillar', 'donkey', 'eagle', 'pig', 'raccoon', 'beaver', 'axolotl', 'tapir', 'skunk', 'beetle', 'platypus', 'hog', 'hyena', 'jackalope', 'yeti', 'crystal-golem', 'dragon'];
export const friendCount = () => Object.keys(save.done).length;
