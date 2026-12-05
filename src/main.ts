import { k } from './k';
import { loadSprites } from './sprites';
import { SCENES } from './consts';
import { addGameScene } from './game';
import { addLoseScene, addStartScene, addWinScene } from './scenes';

loadSprites();

addStartScene();
addGameScene();
addLoseScene();
addWinScene();

k.go(SCENES.start);
